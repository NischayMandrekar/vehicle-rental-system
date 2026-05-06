async function apiRequest(url, options = {}) {
  return new Promise((resolve) => {
    const xhr = new XMLHttpRequest();
    xhr.open(options.method || "GET", url, true);

    if (options.headers) {
      Object.entries(options.headers).forEach(([key, value]) => {
        xhr.setRequestHeader(key, value);
      });
    }

    xhr.onreadystatechange = function onReadyStateChange() {
      if (xhr.readyState !== 4) return;
      const xml = new DOMParser().parseFromString(xhr.responseText || "", "application/xml");
      const status = xml.querySelector("status")?.textContent || "error";
      const message = xml.querySelector("message")?.textContent || "Request failed.";
      resolve({ ok: status === "success", message, xml });
    };

    xhr.onerror = function onError() {
      resolve({ ok: false, message: "Network error.", xml: null });
    };

    xhr.send(options.body || null);
  });
}
function textOf(node, selector) { return node?.querySelector(selector)?.textContent?.trim() || ''; }
function serializeForm(formData) { return new URLSearchParams(formData).toString(); }
