// QuickContact - vCard + QR mini web app

const THEME_STORAGE_KEY = "quickcontact-theme";
const THEME_CUSTOM_FROM_KEY = "quickcontact-theme-from";
const THEME_CUSTOM_TO_KEY = "quickcontact-theme-to";

const THEMES = {
  default: { from: "#020617", via: "#020617", to: "#0f172a" },
  navy: { from: "#0f172a", via: "#1e293b", to: "#1e3a5f" },
  emerald: { from: "#022c22", via: "#064e3b", to: "#134e3a" },
  violet: { from: "#1e1b4b", via: "#312e81", to: "#3730a3" },
  warm: { from: "#431407", via: "#7c2d12", to: "#9a3412" },
};

/**
 * Arka plan temasını uygula.
 */
const applyTheme = (from, via, to) => {
  const root = document.documentElement;
  const appBg = document.getElementById("appBackground");
  if (!appBg) return;
  root.style.setProperty("--theme-from", from);
  root.style.setProperty("--theme-via", via || from);
  root.style.setProperty("--theme-to", to);
  appBg.style.setProperty("--theme-from", from);
  appBg.style.setProperty("--theme-via", via || from);
  appBg.style.setProperty("--theme-to", to);
};

/**
 * Sayfa hazır olduğunda başlangıç kurulumunu yap.
 */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const generateButton = document.getElementById("generateButton");
  const downloadVcfButton = document.getElementById("downloadVcfButton");
  const downloadQrButton = document.getElementById("downloadQrButton");
  const qrContainer = document.getElementById("qrContainer");
  const qrPlaceholderText = document.getElementById("qrPlaceholderText");
  const statusMessage = document.getElementById("statusMessage");
  const themeSwitcher = document.getElementById("themeSwitcher");
  const themeColorFrom = document.getElementById("themeColorFrom");
  const themeColorTo = document.getElementById("themeColorTo");

  if (
    !form ||
    !generateButton ||
    !downloadVcfButton ||
    !downloadQrButton ||
    !qrContainer ||
    !statusMessage
  ) {
    // Güvenlik için; DOM yapısı beklenenden farklıysa hiçbir şey yapma.
    // eslint-disable-next-line no-console
    console.warn("QuickContact: Gerekli DOM elemanları bulunamadı.");
    return;
  }

  // Kayıtlı arka plan temasını uygula (kayıt yoksa mor)
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  const savedFrom = localStorage.getItem(THEME_CUSTOM_FROM_KEY);
  const savedTo = localStorage.getItem(THEME_CUSTOM_TO_KEY);
  if (savedTheme === "custom" && savedFrom && savedTo) {
    applyTheme(savedFrom, savedFrom, savedTo);
    if (themeColorFrom) themeColorFrom.value = savedFrom;
    if (themeColorTo) themeColorTo.value = savedTo;
  } else if (savedTheme && THEMES[savedTheme]) {
    const t = THEMES[savedTheme];
    applyTheme(t.from, t.via, t.to);
  } else {
    const t = THEMES.violet;
    applyTheme(t.from, t.via, t.to);
  }

  const setActiveThemeButton = (themeId) => {
    themeSwitcher.querySelectorAll("[data-theme]").forEach((btn) => {
      const isActive = btn.getAttribute("data-theme") === themeId;
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
      btn.classList.toggle("ring-2", isActive);
      btn.classList.toggle("ring-brand-400", isActive);
      btn.classList.toggle("ring-offset-2", isActive);
      btn.classList.toggle("ring-offset-slate-950", isActive);
    });
  };

  const handleThemeSelect = (themeId) => {
    if (themeId === "custom") return;
    if (THEMES[themeId]) {
      const t = THEMES[themeId];
      applyTheme(t.from, t.via, t.to);
      localStorage.setItem(THEME_STORAGE_KEY, themeId);
      setActiveThemeButton(themeId);
    }
  };

  const handleCustomColor = () => {
    const from = themeColorFrom ? themeColorFrom.value : "#020617";
    const to = themeColorTo ? themeColorTo.value : "#0f172a";
    applyTheme(from, from, to);
    localStorage.setItem(THEME_STORAGE_KEY, "custom");
    localStorage.setItem(THEME_CUSTOM_FROM_KEY, from);
    localStorage.setItem(THEME_CUSTOM_TO_KEY, to);
    setActiveThemeButton("custom");
  };

  if (themeSwitcher) {
    const initialTheme = localStorage.getItem(THEME_STORAGE_KEY) || "violet";
    setActiveThemeButton(initialTheme === "custom" ? "default" : initialTheme);
    themeSwitcher.querySelectorAll("[data-theme]").forEach((btn) => {
      btn.addEventListener("click", () => handleThemeSelect(btn.getAttribute("data-theme")));
    });
  }
  if (themeColorFrom) themeColorFrom.addEventListener("input", handleCustomColor);
  if (themeColorTo) themeColorTo.addEventListener("change", handleCustomColor);

  let latestVCardText = "";

  /**
   * Formdaki verileri oku.
   */
  const getFormData = () => {
    const getValue = (id) => {
      const element = document.getElementById(id);
      if (!element) {
        return "";
      }

      return element.value.trim();
    };

    return {
      firstName: getValue("firstName"),
      lastName: getValue("lastName"),
      title: getValue("title"),
      organization: getValue("organization"),
      phone: getValue("phone"),
      email: getValue("email"),
      website: getValue("website"),
      instagram: getValue("instagram"),
      linkedin: getValue("linkedin"),
      twitter: getValue("twitter"),
      github: getValue("github"),
      customLabel: getValue("customLabel"),
      customUrl: getValue("customUrl"),
    };
  };

  /**
   * Verilen verilerden vCard 3.0 içeriği üret.
   * Hiçbir alan zorunlu değildir, sadece dolu alanlar işlenir.
   */
  const buildVCard = (data) => {
    const lines = [];

    lines.push("BEGIN:VCARD");
    lines.push("VERSION:3.0");

    const hasName = data.firstName || data.lastName;
    const displayNameParts = [];

    if (data.firstName) {
      displayNameParts.push(data.firstName);
    }
    if (data.lastName) {
      displayNameParts.push(data.lastName);
    }

    const displayName = displayNameParts.join(" ").trim();

    if (hasName) {
      const lastName = data.lastName || "";
      const firstName = data.firstName || "";
      lines.push(`N:${lastName};${firstName};;;`);
      lines.push(`FN:${displayName}`);
    } else if (data.phone || data.email) {
      // İsim yoksa, FN alanını telefon veya e-posta ile doldur.
      const fallbackName = data.phone || data.email || "Bilinmeyen Kişi";
      lines.push("N:;;;;");
      lines.push(`FN:${fallbackName}`);
    }

    if (data.organization) {
      lines.push(`ORG:${data.organization}`);
    }

    if (data.title) {
      lines.push(`TITLE:${data.title}`);
    }

    if (data.phone) {
      lines.push(`TEL;TYPE=CELL:${data.phone}`);
    }

    if (data.email) {
      lines.push(`EMAIL;TYPE=INTERNET:${data.email}`);
    }

    if (data.website) {
      lines.push(`URL:${data.website}`);
    }

    let itemIndex = 1;

    const addLabeledUrl = (label, url) => {
      if (!url) {
        return;
      }

      const index = itemIndex;
      itemIndex += 1;

      // Apple Contacts ile uyumlu etiketli URL alanları
      lines.push(`item${index}.URL:${url}`);
      lines.push(`item${index}.X-ABLabel:${label}`);
    };

    addLabeledUrl("Instagram", data.instagram);
    addLabeledUrl("LinkedIn", data.linkedin);
    addLabeledUrl("X (Twitter)", data.twitter);
    addLabeledUrl("GitHub", data.github);

    if (data.customUrl) {
      const label = data.customLabel || "Diğer";
      addLabeledUrl(label, data.customUrl);
    }

    lines.push("END:VCARD");

    return lines.join("\r\n");
  };

  /**
   * QR konteynerini temizle.
   */
  const clearQrContainer = () => {
    while (qrContainer.firstChild) {
      qrContainer.removeChild(qrContainer.firstChild);
    }
  };

  /**
   * QR kodu üret ve alana render et.
   * QR kütüphanesi yoksa veya hata olursa kullanıcıya mesaj gösterir.
   */
  const renderQrCode = (text) => {
    clearQrContainer();

    if (typeof window.QRCode === "undefined") {
      const fallback = document.createElement("p");
      fallback.className = "max-w-[18rem] text-center text-xs text-amber-400";
      fallback.setAttribute("role", "alert");
      fallback.textContent =
        "QR kütüphanesi yüklenemedi. Sayfayı bir web sunucusu ile aç (örn. terminalde: npx serve .). Yine de \"VCF Dosyasını İndir\" butonu çalışır.";
      qrContainer.appendChild(fallback);
      return;
    }

    try {
      const backgroundColor = "#020617"; // slate-950
      const foregroundColor = "#e5e7eb"; // slate-200

      // eslint-disable-next-line no-undef
      new window.QRCode(qrContainer, {
        text,
        width: 220,
        height: 220,
        colorDark: foregroundColor,
        colorLight: backgroundColor,
        correctLevel: window.QRCode.CorrectLevel.Q,
      });
    } catch (err) {
      const fallback = document.createElement("p");
      fallback.className = "max-w-[18rem] text-center text-xs text-amber-400";
      fallback.setAttribute("role", "alert");
      fallback.textContent =
        "QR oluşturulamadı. VCF Dosyasını İndir butonunu kullanabilirsin.";
      qrContainer.appendChild(fallback);
      console.error("QuickContact QR hatası:", err);
    }
  };

  /**
   * Aksiyon butonlarını aktif/pasif hale getir.
   */
  const setActionsEnabled = (enabled) => {
    downloadVcfButton.disabled = !enabled;
    downloadQrButton.disabled = !enabled;
  };

  /**
   * Durum mesajını güncelle.
   */
  const updateStatusMessage = (message, isError = false) => {
    statusMessage.textContent = message;
    if (isError) {
      statusMessage.classList.remove("text-slate-500");
      statusMessage.classList.add("text-rose-400");
      return;
    }

    statusMessage.classList.remove("text-rose-400");
    statusMessage.classList.add("text-slate-500");
  };

  /**
   * Kartvizit oluşturma (vCard + QR).
   */
  const handleGenerateCard = () => {
    const data = getFormData();

    const hasAnyField = Object.values(data).some((value) => value && value.length > 0);

    if (!hasAnyField) {
      setActionsEnabled(false);
      clearQrContainer();

      if (qrPlaceholderText) {
        qrContainer.appendChild(qrPlaceholderText);
      }

      updateStatusMessage(
        "En az bir alan doldurmalısın. Örneğin sadece telefon ya da e-posta girebilirsin.",
        true
      );
      latestVCardText = "";
      return;
    }

    const vcardText = buildVCard(data);
    latestVCardText = vcardText;

    renderQrCode(vcardText);
    setActionsEnabled(true);

    updateStatusMessage(
      "Kartvizitin hazır! QR kodu okutulduğunda cihazlarda doğrudan kişi ekleme ekranı açılacaktır."
    );
  };

  /**
   * VCF dosyasını indir.
   */
  const handleDownloadVcf = () => {
    if (!latestVCardText) {
      handleGenerateCard();
    }

    if (!latestVCardText) {
      return;
    }

    const blob = new Blob([latestVCardText], {
      type: "text/vcard;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "quickcontact.vcf";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    updateStatusMessage(
      "VCF dosyan indirildi. Dosyayı açtığında rehberine kişi ekleme ekranı açılacaktır."
    );
  };

  /**
   * QR kod görselini indir.
   */
  const handleDownloadQr = () => {
    const canvas = qrContainer.querySelector("canvas");
    const image = qrContainer.querySelector("img");

    let dataUrl = "";

    if (canvas && typeof canvas.toDataURL === "function") {
      dataUrl = canvas.toDataURL("image/png");
    } else if (image && image.src) {
      dataUrl = image.src;
    }

    if (!dataUrl) {
      updateStatusMessage(
        "Önce bir kartvizit oluşturmalısın. Ardından QR kod indirilebilir.",
        true
      );
      return;
    }

    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = "quickcontact-qr.png";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    updateStatusMessage(
      "QR kod görseli indirildi. Bunu galerin üzerinden paylaşabilirsin."
    );
  };

  /**
   * Form submit (Enter tuşu) davranışı.
   */
  const handleFormSubmit = (event) => {
    event.preventDefault();
    handleGenerateCard();
  };

  // Event listener'lar
  form.addEventListener("submit", handleFormSubmit);
  generateButton.addEventListener("click", handleGenerateCard);
  downloadVcfButton.addEventListener("click", handleDownloadVcf);
  downloadQrButton.addEventListener("click", handleDownloadQr);
});

