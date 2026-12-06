Original link: https://docs.liara.ir/references/mcp/grok-build/

# اتصال Grok Build به Liara MCP

[Video link](https://media.liara.ir/mcp/grok-build/mcp-grok-build.mp4)

برای اتصال Grok Build به Liara MCP، تنها کافیست تا گام‌های زیر را طی کنید:

۱. ورود به بخش Open MCPs  
در Grok Build، از بخش Settings، وارد قسمت Open MCPs شوید.

۲. اضافه کردن MCP Server  
در بخش Customize، بر روی دکمه New MCP Server کلیک کنید.

۳. تنظیم Liara MCP  
در تب جدید باز شده، در آبجکت `mcpServers`، قطعه کد زیر را اضافه کنید:

```bash
"liara": {
      "url": "https://mcp.liara.ir/mcp",
      "headers": {
        "Authorization": "Bearer TOKEN"
      }
    }
```

طبق مستندات [دریافت توکن API](https://docs.liara.ir/references/api/about/#api-access-key)، یک توکن API از حساب خود دریافت کرده و سپس جایگزین عبارت `TOKEN` در قطعه کد فوق کنید.

در صورتی که قصد دارید با استفاده از MCP لیارا، فقط به سرویس‌های خاصی از لیارا دسترسی داشته باشید،  
می‌توانید با کلیک بر روی MCP لیارا، گزینه‌های مورد نیاز خود را روشن گذاشته و سایر آن‌ها را، خاموش کنید.

پس از انجام کارهای فوق، می‌توانید از MCP لیارا برای مدیریت حساب و سرویس‌های خود در لیارا، استفاده کنید.

## all links

[All links of docs](https://docs.liara.ir/all-links-llms.txt)
