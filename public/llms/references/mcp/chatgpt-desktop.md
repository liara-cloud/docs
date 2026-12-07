Original link: https://docs.liara.ir/references/mcp/chatgpt-desktop/

# اتصال Codex به Liara MCP

[Video link](https://media.liara.ir/mcp/codex/codex-mcp.mp4)

برای اتصال Codex به Liara MCP، تنها کافیست تا گام‌های زیر را طی کنید:

1. ورود به بخش Plugins  
در Codex (برنامه ChatGPT)، از بخش Settings، وارد قسمت Plugins شوید.

2. اضافه کردن MCP Server  
در بخش Plugins، بر روی دکمه Add کلیک کرده و سپس گزینه Add MCP Server را بزنید.

3. تنظیم Liara MCP  
در بخش جدید باز شده، در قسمت Connect to a custom MCP، در فیلد Name، یک نام دلخواه برای Liara MCP انتخاب کنید.  
در قسمت Type، نوع را بر روی Streamable HTTP بگذارید. در بخش URL، آدرس زیر را قرار دهید:

```bash
https://mcp.liara.ir/mcp
```

طبق مستندات [دریافت توکن API](https://docs.liara.ir/references/api/about/#api-access-key)، یک توکن API از حساب خود دریافت کرده و سپس در قسمت Bearer token env var، آن را قرار دهید.

در صورتی که قصد دارید با استفاده از MCP لیارا، فقط به سرویس‌های خاصی از لیارا دسترسی داشته باشید،  
می‌توانید اسم سرویس‌های مدنظرتان را با Headers با key به مقدار `X-Mcp-Toolsets` تنظیم کنید. به عنوان مثال، اگر فقط قصد دارید به سرویس پلتفرم و دیتابیس دسترسی داشته باشید، در بخش value کافیست تا مقدار paas,dbaas را بنویسید.

4. ذخیره تنظیمات و MCP  
در نهایت، بر روی گزینه Save کلیک کنید تا Liara MCP ثبت و ذخیره شود.

پس از انجام کارهای فوق، می‌توانید از MCP لیارا برای مدیریت حساب و سرویس‌های خود در لیارا، استفاده کنید.

## all links

[All links of docs](https://docs.liara.ir/all-links-llms.txt)
