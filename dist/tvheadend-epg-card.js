class TVHeadendEPGCard extends HTMLElement {
  set hass(hass) {
    this._hass = hass;
    this.render();
  }

  connectedCallback() {
    this.innerHTML = `<ha-card header="TVHeadend EPG">
      <div id="content">Loading...</div>
    </ha-card>`;

    this._hass.callService("tvheadend_epg", "refresh_epg");
  }

  async render() {
    const resp = await fetch("/local/tvheadend_epg_cache.json");
    const epg = await resp.json();

    const content = epg.map(e => `
      <div>
        <b>${e.channelName}</b><br>
        ${new Date(e.start * 1000).toLocaleTimeString()} -
        ${e.title}
      </div>
    `).join("");

    this.querySelector("#content").innerHTML = content;
  }
}

customElements.define("tvheadend-epg-card", TVHeadendEPGCard);
