(() => {
  const notice = document.querySelector(".cookie-notice");
  const name = "ad2ad_notice";
  const setNotice = seconds => {
    try {
      const secure = location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `${name}=1; Max-Age=${seconds}; Path=/; SameSite=Lax${secure}`;
    } catch {
      // Storage can be blocked. Dismiss only for the current page in that case.
    }
  };

  try {
    notice.hidden = document.cookie.split(/;\s*/).includes(name + "=1");
  } catch {
    notice.hidden = false;
  }

  document.querySelector("#dismiss").onclick = () => { notice.hidden = true; };
  document.querySelector("#remember").onclick = () => {
    setNotice(180 * 86400);
    notice.hidden = true;
  };
  document.querySelector("#reset-notice").onclick = () => {
    setNotice(0);
    document.querySelector("#cookies").close();
    notice.hidden = false;
    notice.querySelector("a").focus();
  };

  for (const link of document.querySelectorAll(".policy-links a")) {
    link.addEventListener("click", event => {
      event.preventDefault();
      document.querySelector(link.hash).showModal();
    });
  }
})();
