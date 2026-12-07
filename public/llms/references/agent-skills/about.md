Original link: https://docs.liara.ir/references/agent-skills/about/

# اسکیل‌های لیارا برای Agentها

## اسکیل یا Skill چیست؟

Skill، مجموعه‌ای از دستورالعمل‌ها، دانش تخصصی و گاهی کدها و منابع آماده است که به یک Agent یاد می‌دهد چگونه یک کار مشخص را به‌درستی انجام دهد. 

تحلیل داده، ساخت پاورپوینت، بررسی کد یا تهیه گزارش مالی، هرکدام می‌توانند یک Skill باشند. Agent با توجه به درخواست کاربر، مهارت مناسب را انتخاب و اجرا می‌کند. مزیت اصلی Skillها این است که می‌توان یک روش انجام کار را یک‌بار تعریف کرد و بارها با دقت و کیفیت یکنواخت‌تر، بدون نیاز به توضیح مجدد یا آموزش دوباره مدل، از آن استفاده کرد.

## اسکیل لیارا چیست؟

Agent Liara Skills یا اسکیل‌های لیارا مجموعه‌ای از دستورالعمل‌های تخصصی و آماده هستند که به ایجنت‌های هوش مصنوعی کمک می‌کنند تا با سرویس‌های ابری لیارا کار کنند.  
این مهارت‌ها دانش و مراحل موردنیاز برای انجام عملیات مختلف، از استقرار برنامه و مدیریت زیرساخت تا عیب‌یابی و بهینه‌سازی منابع را در اختیار ایجنت‌ها قرار می‌دهند. 

![liara skills concept](https://media.liara.ir/agent-liara-skills/agent-skills.png)  

## چگونه از اسکیل‌های لیارا استفاده کنیم؟

در ادامه، نحوه استفاده از اسکیل‌های لیارا در Agentهای مختلف هوش مصنوعی، قرار گرفته است: 

## ChatGPT Desktop App

```js
npx skills add liara-cloud/agent-skills --skill "*" -a codex -g -y
```

## Grok Build Desktop App

```js
npx skills add liara-cloud/agent-skills --skill "*" -a cursor -g -y
```

## Codex CLI

```js
npx skills add liara-cloud/agent-skills --skill "*" -a codex -g -y
```

## Claude Code CLI

```js
npx skills add liara-cloud/agent-skills --skill "*" -a claude-code -g -y
```

## Other Agents

```js
npx skills add liara-cloud/agent-skills --skill "*" -g
```

## نصب پلاگین لیارا

## ChatGPT Desktop & Codex CLI

```js
codex plugin marketplace add liara-cloud/agent-skills --ref master && codex plugin add liara@liara
```

پس از اجرای دستور فوق در ترمینال، هنگام درخواست توکن، کلید API لیارا را بدون پیشوند Bearer وارد کنید.

## Claude Code CLI

```js
claude plugin install liara --marketplace liara-cloud/agent-skills
```

پس از اجرای دستور فوق در ترمینال،  
برای تنظیم توکن، دستور زیر را داخل Claude Code اجرا کنید.

```js
/plugin configure liara@liara
```

```js
/plugin configure liara@liara
```

## all links

[All links of docs](https://docs.liara.ir/all-links-llms.txt)
