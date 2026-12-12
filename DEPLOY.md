# Despliegue de `ottoluna.moonplace.cc` en Contabo VPS + Easypanel + Cloudflare

## 1. Agregar tus videos cortos de demo (`.mp4` / `.webm`)
Coloca tus videos cortos en loop (sin audio, optimizados a 720p y pocos MB) dentro de `public/videos/`:
- `public/videos/rag-telecom.mp4`
- `public/videos/drumscribe.mp4`
- `public/videos/ran-suite.mp4`
- `public/videos/bvl-scanner.mp4`
- `public/videos/whatsapp-ai.mp4`
- `public/videos/scraping-ops.mp4`

> Tip para comprimir con `ffmpeg` a menos de 2–3 MB sin audio:
> ```bash
> ffmpeg -i input.mp4 -an -vcodec libx264 -crf 26 -vf "scale=1280:-2" -movflags +faststart public/videos/drumscribe.mp4
> ```

---

## 2. Configurar Webhook en `n8n` -> Telegram (Importar JSON)
Ya tienes el workflow listo para importar en **`n8n-cv-contact-workflow.json`**:

1. En tu proyecto `automatizacion` de Easypanel, abre **n8n** y crea un workflow nuevo.
2. En el menú superior derecho (**`...`**) haz clic en **Import from File** y selecciona `n8n-cv-contact-workflow.json`.
3. Abre el nodo **Enviar Alerta Telegram**:
   - Selecciona tu credencial de **Telegram Bot** (la misma que ya usas para tus alertas de bolsa).
   - En **Chat ID**, reemplaza `REEMPLAZAR_CON_TU_CHAT_ID` por tu Chat ID de Telegram.
4. *(Opcional)* En el nodo **Webhook Contacto CV -> Options -> Allowed Origins**, cambia `*` por `https://ottoluna.moonplace.cc` cuando ya esté en producción.
5. **Activa** el workflow (switch *Active* arriba) y copia la **Production URL** del Webhook (ej. `https://tu-n8n.moonplace.cc/webhook/cv-contacto`).

---

## 3. DNS en Cloudflare
En el panel de **Cloudflare** para `moonplace.cc`:
1. Ve a **DNS -> Records -> Add record**:
   - **Type**: `A`
   - **Name**: `ottoluna`
   - **IPv4 address**: `173.212.222.2`
   - **Proxy status**: `Proxied` (nube naranja activada)
2. En **SSL/TLS -> Overview**, asegúrate de tener modo `Full` (o `Full (strict)` si Easypanel emite certificado).

---

## 4. Crear la App en Easypanel
1. Sube este repositorio a GitHub.
2. En **Easypanel**, crea un nuevo proyecto (ej. `cv_web`) y agrega un servicio tipo **App**.
3. En **Source**: conecta tu repositorio de GitHub y selecciona **Dockerfile** como método de build.
4. En **Environment / Build Args**:
   Agrega la variable:
   ```env
   VITE_N8N_WEBHOOK_URL=https://tu-n8n.moonplace.cc/webhook/cv-contacto
   ```
   *(Importante: al ser una web estática con Vite, la variable se inyecta en tiempo de compilación, por eso el `Dockerfile` la declara como `ARG VITE_N8N_WEBHOOK_URL`.)*
5. En **Domains**: agrega `ottoluna.moonplace.cc` apuntando al puerto `80`.
6. Haz clic en **Deploy**. El contenedor Nginx consumirá ~10–20 MB de RAM.
