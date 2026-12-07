Original link: https://docs.liara.ir/references/mcp/claude/

# اتصال Claude به Liara MCP

[Video link](https://media.liara.ir/mcp/claude/claude-mcp.mp4)

برای اتصال Claude به Liara MCP، تنها کافیست تا گام‌های زیر را طی کنید:

۱. ورود به بخش Plugins   
در Claude، وارد قسمت Plugins شوید.

۲. اضافه کردن MCP Server   
در بخش Plugins، بر روی دکمه Add و سپس دکمه Add custom connector کلیک کنید.

۳. تنظیم Liara MCP   
در کارت جدید باز شده، در قسمت Server URL، لینک زیر را قرار دهید:

```bash
https://mcp.liara.ir/mcp
```

سپس بر روی گزینه Continue کلیک کنید. در ادامه، در قسمت Sign-in method، گزینه API Key را انتخاب کنید.

طبق مستندات [دریافت توکن API](https://docs.liara.ir/references/api/about/#api-access-key)، یک توکن API از حساب خود دریافت کرده و سپس در بخش API key قرار دهید.

در صورتی که قصد دارید با استفاده از MCP لیارا، فقط به سرویس‌های خاصی از لیارا دسترسی داشته باشید،  
می‌توانید در بخش Other options بر روی گزینه Add extra header کلیک کنید و اسم سرویس‌های مدنظرتان را با Headers با key به مقدار `X-Mcp-Toolsets` تنظیم کنید. به عنوان مثال، اگر فقط قصد دارید به سرویس پلتفرم و دیتابیس دسترسی داشته باشید، در بخش value کافیست تا مقدار paas,dbaas را بنویسید.

در نهایت، کافیست تا بر روی Add کلیک کرده تا MCP لیارا ذخیره شود.

پس از انجام کارهای فوق، می‌توانید از MCP لیارا برای مدیریت حساب و سرویس‌های خود در لیارا، استفاده کنید.

## all links

[All links of docs](https://docs.liara.ir/all-links-llms.txt)
