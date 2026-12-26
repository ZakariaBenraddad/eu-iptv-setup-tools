# Guia Técnico IPTV, Smart TV e Firestick em Portugal (2026/2027) — MEO, NOS, Vodafone PT e DIGI

Referência técnica open-source para configurar leitores de media (TiviMate, IBO Pro Player, IPTV Smarters Pro, UHF) em televisões Samsung, LG, Hisense, Fire TV Stick, Xiaomi TV Box S e Apple TV 4K em Portugal sem travamentos em noites de Liga Portugal, Dérbi e Liga dos Campeões.

> **Ferramentas Gratuitas em Português (100% no browser):**
> - [Códigos Downloader 2026/2027 Verificados](https://www.cosystream.eu/pt/downloader-codes-iptv?utm_source=github&utm_medium=docs_pt&utm_campaign=eu-iptv-setup-tools)
> - [Descodificador de Erros TiviMate 403/458 & IBO](https://www.cosystream.eu/pt/iptv-error-codes?utm_source=github&utm_medium=docs_pt&utm_campaign=eu-iptv-setup-tools)
> - [Conversor M3U ↔ Xtream Codes (`get.php`)](https://www.cosystream.eu/pt/iptv-xtream-codes-m3u-guide?utm_source=github&utm_medium=docs_pt&utm_campaign=eu-iptv-setup-tools)
> - [Otimizador Local de Listas M3U para Smart TV](https://www.cosystream.eu/pt/m3u-playlist-checker?utm_source=github&utm_medium=docs_pt&utm_campaign=eu-iptv-setup-tools)
> - [Diagnóstico Anti-Buffering 60s (MEO/NOS/Vodafone)](https://www.cosystream.eu/pt/fix-iptv-buffering?utm_source=github&utm_medium=docs_pt&utm_campaign=eu-iptv-setup-tools)

---

## 1. Aviso Importante: Fire TV Stick 4K Select (Vega OS)

O novo **Amazon Fire TV Stick 4K Select** utiliza **Vega OS** (Linux) e **não aceita instalação de ficheiros `.apk`** via Downloader. Para usar TiviMate, Sparkle TV ou Televizo em Portugal, escolha:
- **Fire TV Stick 4K ou 4K Max (Fire OS)**
- **Xiaomi TV Box S (Google TV)**
- **Apple TV 4K** (com a app nativa **UHF** da App Store)

---

## 2. Códigos AFTVnews Downloader Verificados (2026/2027)

| Aplicação | Código Principal | Alternativo | Nota Técnica |
| :--- | :---: | :---: | :--- |
| **TiviMate** | `272483` | — | Melhor EPG, Catch-Up e 50fps em Fire OS / Android TV |
| **IPTV Smarters Pro** | `6468112` | `78522` | Configuração rápida via Xtream Codes API |
| **IBO Pro Player** | `481220` | `834339` | Portal web oficial: **`iboproapp.com`** |
| **Sparkle TV** | `7090558` | — | Interface limpa para Google TV com DVR |
| **XCIPTV** | `7628011` | — | Motor duplo ExoPlayer + VLC |
| **Televizo** | `474318` | — | Leve e rápido em boxes mais antigas |
| **TROYPOINT Toolbox** | `250931` | `28907` | Diretório curado de instaladores |

---

## 3. Samsung, LG e Hisense: Resolver "Playlist Empty"

1. **Portal Web Correto:**
   - **IBO Pro Player** → **`iboproapp.com`**
   - **IBO Player (clássico)** → **`iboiptv.com`**
2. **Limite de Memória RAM na Smart TV:** Listas mundiais com mais de 80.000 linhas bloqueiam o parser em Tizen, webOS e VIDAA. Use `node tools/m3u-slimmer.mjs lista.m3u --keep "PT,UK,SPORTS" --out slim.m3u` ou a versão browser em [cosystream.eu/pt/m3u-playlist-checker](https://www.cosystream.eu/pt/m3u-playlist-checker?utm_source=github&utm_medium=docs_pt&utm_campaign=eu-iptv-setup-tools).
3. **Prefira Xtream Codes API** (`Server URL`, `Username`, `Password`) em vez de colar URLs `.m3u` gigantes no comando da TV.

---

## 4. Eliminar Buffering na MEO, NOS, Vodafone PT e DIGI em Dias de Jogo

| Operador PT | Sintoma Comum | Correção Recomendada |
| :--- | :--- | :--- |
| **MEO (FiberGateway)** | Micro-paragens ou Erro 403 em hora de ponta | Desativar **IPv6** na box/router + DNS `1.1.1.1` / `1.0.0.1` + usar formato **HLS (`.m3u8`)** |
| **NOS (Giga Router)** | Quebra de fluidez em 4K/50fps via Wi-Fi | Ligar por **cabo Ethernet** ou fixar banda **Wi-Fi 5 GHz** + DNS `1.1.1.1` |
| **Vodafone PT** | Erro `HttpDataSourceException` em jogos grandes | Confirmar `http://` vs `https://`, testar **hotspot 5G** durante 2 min para isolar routing do operador |
| **DIGI PT** | Latência em streams MPEG-TS | Ativar **Descodificação por Hardware (HW)** + alternar saída para **HLS (`.m3u8`)** |

---

*Ver também: [Guia IPTV Portugal (cosystream.eu/pt/iptv-portugal)](https://www.cosystream.eu/pt/iptv-portugal?utm_source=github&utm_medium=docs_pt&utm_campaign=eu-iptv-setup-tools) · [Checklist Anti-Burla 6 Pontos](https://www.cosystream.eu/pt/iptv-buyer-checklist?utm_source=github&utm_medium=docs_pt&utm_campaign=eu-iptv-setup-tools)*
