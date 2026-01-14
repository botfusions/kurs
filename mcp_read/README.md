# Notion MCP Setup Guide

## Özet
Notion entegrasyonunda yaşanan "erişim/yetki" sorunlarını çözmek için gereken doğru yapılandırma rehberidir.

## Sorun: Eski Yöntem (Local/Token)
- Eski yapılandırmada `@notionhq/notion-mcp-server` paketi ve sabit bir `ntn_...` API anahtarı (Internal Integration Token) kullanılıyordu.
- **Kısıtlama:** Bu yöntemle bot, sadece **manuel olarak paylaşılan ("Add connections" ile eklenen)** sayfaları görebilir. Varsayılan olarak kördür.

## Çözüm: Yeni Yöntem (Hosted/OAuth)
- Notion'un resmi **Hosted MCP** servisi kullanılmalıdır.
- **Avantajı:** OAuth 2.0 üzerinden giriş yapmanızı sağlar ve **tüm çalışma alanına (workspace)** otomatik erişim verir. Tek tek sayfa paylaşmaya gerek kalmaz.

## Yapılandırma (Config)

`claude_desktop_config.json` (veya `mcp_config.json`) dosyanıza eklemeniz gereken doğru kod bloğu şudur:

```json
{
  "mcpServers": {
    "Notion": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "https://mcp.notion.com/mcp"
      ]
    }
  }
}
```

## Kurulum Adımları
1. Bu yapılandırmayı dosyaya ekleyin.
2. Claude Desktop'ı (veya ilgili ajanı) tamamen kapatıp yeniden açın.
3. Notion aracını ilk kez kullanmaya çalıştığınızda, tarayıcınızda bir **Notion İzin Ekranı** açılacaktır.
4. "Allow" (İzin Ver) diyerek çalışma alanınızı seçin.
5. İşlem tamam! Artık botunuz tüm sayfaları okuyabilir ve düzenleyebilir.
