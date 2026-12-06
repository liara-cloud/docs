Original link: https://docs.liara.ir/ai/grok-x-ai/

# شروع به کار با هوش مصنوعی X-AI/Grok

[Grok](https://grok.com) یک مدل هوش مصنوعی گفت‌وگومحور است که توسط شرکت xAI، به رهبری ایلان ماسک، توسعه داده شده و با پلتفرم X (توییتر سابق) ادغام شده است. Grok با الهام از شخصیت‌های طناز و جسور طراحی شده و هدفش ارائه پاسخ‌هایی دقیق، گاهی با لحن شوخ‌طبع، و درک بهتر سوالات پیچیده کاربران است. این مدل تلاش می‌کند تا علاوه بر پاسخ‌دهی مبتنی بر داده‌های زنده از شبکه X، تعامل انسانی‌تری با کاربران برقرار کند و رقیبی برای مدل‌هایی مانند GPT و Gemini باشد.

در حال حاضر، لیارا، مدل‌های زیر از X-AI/Grok را در API خود پشتیبانی می‌کند:

- مدل `{item}`

پس از [ایجاد سرویس هوش مصنوعی](https://docs.liara.ir/ai/quick-start) و دریافت `baseUrl` و [ساخت کلید](https://docs.liara.ir/ai/details/keys/#create)، می‌توانید از مدل‌های Grok استفاده کنید.

> در قطعه کدهای ارائه‌شده توسط لیارا برای اتصال به مدل، از OpenAI SDK استفاده می‌شود. تمامی مدل‌هایی که لیارا ارائه می‌دهد؛ سازگار با OpenAI SDK هستند.

## اتصال به مدل

برای اتصال به مدل در سطح کد، می‌توانید از دو ابزار استفاده کنید: 

- `OpenAI SDK`: ابزار رسمی ارائه‌شده توسط [OpenAI](https://openai.com/). تمامی مدل‌های ارائه‌شده در لیارا، با این SDK سازگار هستند.
- `AI SDK`: ابزار ارائه‌شده توسط [Vercel](https://ai-sdk.dev/). این SDK، تنها برای جاوااسکریپت و تایپ‌اسکریپت در دسترس است.

در ادامه، نحوه اتصال به مدل، هم با `OpenAI SDK` و هم با `AI SDK`، بررسی شده است.

## OpenAI SDK

برای اتصال به مدل با OpenAI SDK، می‌توانید از قطعه کدهای زیر، استفاده کنید.

### JavaScript

در ابتدا، برای استفاده از مدل هوش مصنوعی مدنظر خود در جاوااسکریپت، باید پکیج `openai` را نصب کنید. برای این کار، می‌توانید از npm یا yarn استفاده کنید:

```bash
npm install openai # or yarn add openai
```

سپس، می‌توانید مانند قطعه کد زیر، به مدل هوش مصنوعی خود متصل شوید:

```js
const OpenAI = require('openai');

const openai = new OpenAI({
  baseURL: '<baseUrl>',
  apiKey: '<LIARA_API_KEY>',
});

async function main() {
  const completion = await openai.chat.completions.create({
    model: '<model_name>',
    messages: [
      {
        role: 'user',
        content: 'Hello!',
      },
    ],
  });

  console.log(completion.choices[0].message);
}

main();
```

### PHP

در ابتدا، برای استفاده از مدل هوش مصنوعی مدنظر خود در PHP، باید پکیج‌های مورد نیاز را با اجرای دستور زیر، نصب کنید:

```bash
composer require openai-php/client guzzlehttp/guzzle
```

سپس، می‌توانید مانند قطعه کد زیر، به مدل هوش مصنوعی خود متصل شوید:

```php
<?php

require 'vendor/autoload.php';

use OpenAI\Client;
use OpenAI\Laravel\Facades\OpenAI;
use OpenAI\Contracts\ResponseContracts\Chat\CreateResponse;

$yourApiKey = '<LIARA_API_KEY>'; 
$baseUrl = '<baseUrl>'; 
$model = '<model_name>'; 

// Create the OpenAI client
$client = \OpenAI::factory()
    ->withApiKey($yourApiKey)
    ->withBaseUri($baseUrl)
    ->make();

// Send a chat completion request
$result = $client->chat()->create([
    'model' => $model,
    'messages' => [
        ['role' => 'user', 'content' => 'I love U Bro!'],
    ],
]);

// Print the response
echo $result->choices[0]->message->content;
```

### Python

در ابتدا، برای استفاده از مدل هوش مصنوعی مدنظر خود در Python، باید پکیج مورد نیاز را با اجرای دستور زیر، نصب کنید:

```bash
pip install openai
```

سپس، می‌توانید مانند قطعه کد زیر، به مدل هوش مصنوعی خود متصل شوید:

```py
from openai import OpenAI

client = OpenAI(
  base_url="<baseUrl>",
  api_key="<LIARA_API_KEY>",
)

completion = client.chat.completions.create(
  model="<model_name>",
  messages=[
    {
      "role": "user",
      "content": 'Hello!'
    }
  ]
)

print(completion.choices[0].message.content)
```

### .NET

در ابتدا، برای استفاده از مدل هوش مصنوعی مدنظر خود در dotNET (CSharp)، باید پکیج مورد نیاز را با اجرای دستور زیر، نصب کنید:

```bash
dotnet add package OpenAI
```

سپس، می‌توانید مانند قطعه کد زیر، به مدل هوش مصنوعی خود متصل شوید:

```cs
using System.ClientModel;
using OpenAI;
using OpenAI.Chat;

class Program
{
    static void Main()
    {
        string apiKey = "<LIARA_API_KEY>";
        
        string baseUrl = "<baseUrl>";
        
        OpenAIClientOptions options = new OpenAIClientOptions
        {
            Endpoint = new Uri(baseUrl)
        };

        ChatClient client = new(model: "<model_name>", credential: new ApiKeyCredential(apiKey), options: options);

        ChatCompletion completion = client.CompleteChat("Hello!");

        Console.WriteLine($"[ASSISTANT]: {completion.Content[0].Text}");
    }
}
```

### Go

در ابتدا، برای استفاده از مدل هوش مصنوعی مدنظر خود در Go، باید پکیج‌های مورد نیاز را با اجرای دستورات زیر، نصب کنید:

```bash
go get package github.com/openai/openai-go
go get package github.com/openai/openai-go/option
```

سپس، می‌توانید مانند قطعه کد زیر، به مدل هوش مصنوعی خود متصل شوید:

```bash
package main

import (
	"context"
	"fmt"

	"github.com/openai/openai-go"
	"github.com/openai/openai-go/option"
)

func main() {
	const model = "<model_name>" 

	
	client := openai.NewClient(
		option.WithAPIKey("<LIARA_API_KEY>"),
		option.WithBaseURL("<baseUrl>"),       
	)

	chatCompletion, err := client.Chat.Completions.New(context.TODO(), openai.ChatCompletionNewParams{
		Messages: []openai.ChatCompletionMessageParamUnion{
			openai.UserMessage("Hello!"),          
		},
		Model: model,                                           
	})
	if err != nil {
		panic(err.Error())          
	}

	fmt.Println("Model Response:", chatCompletion.Choices[0].Message.Content)
}
```

### cURL

```bash
curl <baseUrl>\chat\completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer <LIARA_API_KEY>" \\
  -d '{
  "model": "<model_name>",
  "messages": [
    {"role": "system", "content": "You are a helpful assistant."},
    {"role": "user", "content": "Hello!"}
  ]
}'
```

## AI SDK

برای اتصال به مدل با AI SDK، در ابتدا باید با اجرای دستور زیر، ماژول‌های مورد نیاز را نصب کنید:

```bash
npm i ai@^4 @ai-sdk/openai-compatible
```

در ادامه، می‌توانید مانند قطعه کد زیر، به مدل متصل شوید:

```bash
// npm i @ai-sdk/openai-compatible
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { generateText } from 'ai';

const { text } = await generateText({
  model: createOpenAICompatible({
    baseURL: "<baseUrl>",
    name: 'example',
    apiKey: "<LIARA_API_TOKEN>",
  }).chatModel("<model_name>"),
  
  
  prompt: 'hey.',

});

console.log('Generated Text:', text);

```

در قطعه کد‌های فوق، به‌جای `<baseUrl>`، آدرس سرویس هوش مصنوعی خود را قرار دهید و به‌جای `<LIARA_API_TOKEN>`، کلید API خود را وارد کنید. همچنین، به‌جای `<model_name>`, نام یکی از مدل‌های فوق را قرار دهید.

## پارامترهای قابل تنظیم

### OpenAI SDK

در OpenAI SDK، شما می‌توانید پارامترهای زیر را تنظیم کنید.

> در نظر داشته باشید که پارامترهای زیر، ممکن است در برخی از مدل‌ها، پشتیبانی نشوند.

- `frequency_penalty`:  عددی بین `-2` تا `2`. کاهش یا افزایش احتمال تکرار کلمات پرتکرار در پاسخ. هرچه بالاتر باشد؛ تنوع بیشتر است
- `logit_bias`:  تغییر احتمال ظاهر شدن توکن‌های خاص
- `n`: تعداد پاسخ‌هایی که قرار است مدل همزمان تولید کند.
- `response_format`: مدل را مجبور می‌کند خروجی را به فرمت خاصی برگرداند
- `seed`: مقدار عددی ثابت برای شروع تولید تصادفی، در صورت نیاز، به خروجی‌های قابل تکرار
- `stop`: آرایه‌ای از رشته‌ها برای اینکه مدل هنگام رسیدن به آن‌ها پاسخ را متوقف کند
- `stream`: اگر `true` باشد، پاسخ مدل به صورت استریم ارسال می‌شود. برای پیاده‌سازی‌های real-time یا رابط کاربری، این حالت مفید است
- `stream_options`: تنظیمات مربوط به حالت `stream`. فقط وقتی استفاده می‌شود که `stream: true` باشد
- `temperature`: عددی بین `0` تا `2`. کنترل میزان تصادفی بودن خروجی؛ عدد کمتر، واقع‌گرایی بیشتر و عدد بیشتر، خلاقیت بیشتر
- `tool_choice`: تعیین کردن اینکه مدل چه زمانی Tool را فراخوانی کند (به‌صورت هوشمند یا همیشه)
- `tools`: مشخص کردن یک‌سری Tool که مدل در صورت نیاز، آن‌ها را فراخوانی کند
- `user`: شناسه‌ی کاربر نهایی. برای دسته‌بندی بهتر درخواست‌ها و جلوگیری از سوءاستفاده، به‌کار می‌رود

در ادامه، مثال استفاده از این پارامترها، در زبان‌های مختلف، قرار گرفته است:

### Python

```bash
from openai import OpenAI

client = OpenAI(
  base_url='<baseUrl>',
  api_key='<LIARA_API_KEY>',
)

response = client.chat.completions.create(
    model="<model_name>",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "write a short article about Machine Learning in json"}
    ],
    frequency_penalty=1.2,
    presence_penalty=1.0,
    temperature=0.8,
    top_p=0.9,
    n=2,
    seed=42,
    stop=["\nUser:", "\nSystem:"],
    logit_bias={"50256": -100}, 
    stream=False,
    stream_options=None,
    response_format={"type": "json_object"},
    tool_choice="auto",
    tools=[
        {
            "type": "function",
            "function": {
                "name": "summarize_text",
                "description": "summarizing a long text",
                "parameters": {
                    "type": "object",
                    "properties": {
                        "text": {"type": "string", "description": "the text should be summarized"}
                    },
                    "required": ["text"]
                }
            }
        }
    ],
)

print(response)
```

در قطعه کد‌ فوق، به‌جای `<baseUrl>`, آدرس سرویس هوش مصنوعی خود را قرار دهید و به‌جای `<LIARA_API_TOKEN>`, کلید API خود را وارد کنید. همچنین، به‌جای `<model_name>`، نام یکی از مدل‌های فوق را قرار دهید.

## اتصال به مدل های تبدیل متن به گفتار (TTS)

برای کار با مدل‌های TTS می‌توانید از ماژول `openai` استفاده کنید. در ادامه، مثال‌های استفاده از مدل‌های TTS آمده است: 

### JavaScript

```js
// npm install openai dotenv
require("dotenv").config();

const fs = require("fs");
const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.LIARA_API_KEY,
  baseURL: process.env.BASE_URL,
});

async function main() {
  const response = await client.audio.speech.create({
    model: process.env.TTS_MODEL_NAME,
    voice: process.env.TTS_VOICE,
    input: "Hello! This audio was generated using X-AI through Liara.",
    response_format: "mp3",
  });

  const buffer = Buffer.from(await response.arrayBuffer());

  fs.writeFileSync("speech.mp3", buffer);

  console.log("Audio saved to speech.mp3");
}

main().catch(console.error);
```

> پروژه کامل قطعه کد فوق در [گیت‌هاب لیارا](https://github.com/liara-cloud/ai-tts-examples/tree/nodejs) قابل مشاهده و استفاده است.

### PHP

```php
<?php
// composer require openai-php/client vlucas/phpdotenv guzzlehttp/guzzle

require __DIR__ . '/vendor/autoload.php';

$dotenv = Dotenv\Dotenv::createImmutable(__DIR__);
$dotenv->load();

$client = OpenAI::factory()
    ->withApiKey($_ENV["LIARA_API_KEY"])
    ->withBaseUri($_ENV["BASE_URL"])
    ->make();

$audio = $client->audio()->speech([
    "model" => $_ENV["TTS_MODEL_NAME"],
    "voice" => $_ENV["TTS_VOICE"],
    "input" => "Hello! This audio was generated using X-AI through Liara on PHP!!! Ohhhh Yeahhhhh!",
    "response_format" => "mp3",
]);

file_put_contents(
    __DIR__ . "/speech.mp3",
    $audio
);

echo "Audio saved to speech.mp3";
```

> پروژه کامل قطعه کد فوق در [گیت‌هاب لیارا](https://github.com/liara-cloud/ai-tts-examples/tree/php) قابل مشاهده و استفاده است.

### Python

```py
# pip install openai python-dotenv
import os
from pathlib import Path

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

client = OpenAI(
    api_key=os.getenv("LIARA_API_KEY"),
    base_url=os.getenv("BASE_URL"),
)

speech_file = Path("speech.mp3")

with client.audio.speech.with_streaming_response.create(
    model=os.getenv("TTS_MODEL_NAME"),
    voice=os.getenv("TTS_VOICE"),
    input="Hello! This audio was generated using X-AI through Liara on Python! it's awesome, right?",
    response_format="mp3",
) as response:
    response.stream_to_file(speech_file)

print("Audio saved to speech.mp3")
```

> پروژه کامل قطعه کد فوق در [گیت‌هاب لیارا](https://github.com/liara-cloud/ai-tts-examples/tree/python) قابل مشاهده و استفاده است.

### .NET

```cs
// dotnet add package OpenAI && dotnet add package DotNetEnv
using System.ClientModel;
using DotNetEnv;
using OpenAI;
using OpenAI.Audio;

Env.Load();

var baseUrl = Environment.GetEnvironmentVariable("BASE_URL")
    ?? throw new Exception("BASE_URL is not defined.");

var apiKey = Environment.GetEnvironmentVariable("LIARA_API_KEY")
    ?? throw new Exception("LIARA_API_KEY is not defined.");

var modelName = Environment.GetEnvironmentVariable("TTS_MODEL_NAME")
    ?? throw new Exception("TTS_MODEL_NAME is not defined.");

var voiceName = Environment.GetEnvironmentVariable("TTS_VOICE")
    ?? throw new Exception("TTS_VOICE is not defined.");

var client = new OpenAIClient(
    credential: new ApiKeyCredential(apiKey),
    options: new OpenAIClientOptions
    {
        Endpoint = new Uri(baseUrl)
    }
);

AudioClient audioClient = client.GetAudioClient(modelName);

GeneratedSpeechVoice voice = new(voiceName);

BinaryData speech = await audioClient.GenerateSpeechAsync(
    "Hello! This audio was generated using X-AI through Liara. On DOTNET!!! This is Crazy!!!!",
    voice,
    new SpeechGenerationOptions
    {
        ResponseFormat = GeneratedSpeechFormat.Mp3
    }
);

await File.WriteAllBytesAsync(
    "speech.mp3",
    speech.ToArray()
);

Console.WriteLine("Audio saved to speech.mp3");
```

> پروژه کامل قطعه کد فوق در [گیت‌هاب لیارا](https://github.com/liara-cloud/ai-tts-examples/tree/dotnet) قابل مشاهده و استفاده است.

### Go

```bash
// go get github.com/openai/openai-go/v3 github.com/joho/godotenv
package main

import (
	"context"
	"fmt"
	"io"
	"os"

	"github.com/joho/godotenv"
	"github.com/openai/openai-go/v3"
	"github.com/openai/openai-go/v3/option"
)

func main() {
	err := godotenv.Load()
	if err != nil {
		panic("Error loading .env file")
	}

	baseURL := os.Getenv("BASE_URL")
	apiKey := os.Getenv("LIARA_API_KEY")
	modelName := os.Getenv("TTS_MODEL_NAME")
	voiceName := os.Getenv("TTS_VOICE")

	client := openai.NewClient(
		option.WithAPIKey(apiKey),
		option.WithBaseURL(baseURL),
	)

	response, err := client.Audio.Speech.New(
		context.Background(),
		openai.AudioSpeechNewParams{
			Model: modelName,

			Voice: openai.AudioSpeechNewParamsVoiceUnion{
				OfString: openai.String(voiceName),
			},

			Input: "Hello! This audio was generated using X-AI through Liara. On Go!!!! Hellll Yeahhhh",

			ResponseFormat: openai.AudioSpeechNewParamsResponseFormatMP3,
		},
	)

	if err != nil {
		panic(err)
	}

	defer response.Body.Close()

	file, err := os.Create("speech.mp3")
	if err != nil {
		panic(err)
	}

	defer file.Close()

	_, err = io.Copy(file, response.Body)
	if err != nil {
		panic(err)
	}

	fmt.Println("Audio saved to speech.mp3")
}
```

> پروژه کامل قطعه کد فوق در [گیت‌هاب لیارا](https://github.com/liara-cloud/ai-tts-examples/tree/go) قابل مشاهده و استفاده است.

در قطعه کدهای فوق، به‌جای `BASE_URL`، آدرس سرویس هوش مصنوعی خود را قرار دهید و به‌جای `LIARA_API_KEY`، کلید API خود را وارد کنید. همچنین، به‌جای `TTS_MODEL_NAME`، نام یکی از مدل‌های TTS و به‌جای `TTS_VOICE`، نام Voice موردنظر را قرار دهید.

## مقادیر قابل استفاده به عنوان متغیر TTS_VOICE

`TTS_VOICE` یک پارامتر در مدل‌های TTS است که مشخص می‌کند مدل هوش مصنوعی با چه صدای از پیش تعریف‌شده‌ای متن را به گفتار تبدیل کند. هر Voice یک پروفایل صوتی مستقل است که ویژگی‌هایی مثل جنسیت صدا، لحن (Tone)، سرعت، حس بیان (Emotion)، لهجه و سبک صحبت کردن را تعیین می‌کند.

در حال حاضر، می‌توانید مقدار متغیر `TTS_VOICE`  را برای مدل‌های مذکور، با مقادیر زیر پر کنید (بعد از `#` ‌یک‌سری توضیحات راجع به هر Voice قرار گرفته است).


```bash
TTS_VOICE=eve          # Energetic and upbeat - British accent
TTS_VOICE=leo          # Authoritative and strong - British accent
TTS_VOICE=rex          # Confident and clear
TTS_VOICE=sal          # Smooth and balanced
TTS_VOICE=ara          # Warm and friendly

TTS_VOICE=lux          # Grounded, calm and quietly wise - Wellness / Narration
TTS_VOICE=kepler       # Inventive, forward-thinking and charismatic - Advertising / Podcast
TTS_VOICE=rigel        # Precise, professional and calmly confident - Australian accent
TTS_VOICE=cosmo        # Bright, curious and easy to follow - Education / Podcast
TTS_VOICE=celeste      # Compassionate, confident and reassuring - Support / Assistant
TTS_VOICE=ursa         # Friendly, warm and steadfast - Assistant / Podcast
TTS_VOICE=sirius       # Quick-witted, clever and playful - Commentary / Characters
TTS_VOICE=lumen        # Warm, articulate and engaging - Education / Advertising
TTS_VOICE=castor       # Charismatic, down-to-earth and easygoing - Sales / Support
TTS_VOICE=naksh        # Warm, thoughtful and wise - Indian accent
TTS_VOICE=atlas        # Confident, commanding and reassuring - Sales / Assistant
TTS_VOICE=aurora       # Serene, steady and radiant - Support / Assistant
TTS_VOICE=liora        # Calm, grounded and luminous - Wellness / Assistant
```

## اتصال به مدل های تبدیل گفتار به متن (STT)

برای کار با مدل‌های TTS می‌توانید از ماژول `openai` استفاده کنید. در ادامه، مثال‌های استفاده از مدل‌های TTS آمده است: 

### JavaScript

```js
// npm install openai dotenv

require("dotenv").config();

const fs = require("fs");
const path = require("path");
const OpenAI = require("openai");
const { toFile } = require("openai");

const client = new OpenAI({
  apiKey: process.env.LIARA_API_KEY,
  baseURL: process.env.BASE_URL,
});

async function main() {
  const audioPath = path.resolve(process.env.AUDIO_FILE);

  if (!fs.existsSync(audioPath)) {
    throw new Error(`Audio file not found: ${audioPath}`);
  }

  const extension = path.extname(audioPath).toLowerCase();

  const mimeTypes = {
    ".mp3": "audio/mpeg",
    ".wav": "audio/wav",
    ".flac": "audio/flac",
    ".m4a": "audio/mp4",
    ".ogg": "audio/ogg",
    ".webm": "audio/webm",
    ".aac": "audio/aac",
  };

  const mimeType = mimeTypes[extension];

  if (!mimeType) {
    throw new Error(`Unsupported audio format: ${extension}`);
  }

  const audioBuffer = fs.readFileSync(audioPath);

  const audioFile = await toFile(
    audioBuffer,
    path.basename(audioPath),
    {
      type: mimeType,
    }
  );

  const transcription = await client.audio.transcriptions.create({
    model: process.env.STT_MODEL_NAME,
    file: audioFile,
  });

  console.log(transcription.text);
}

main().catch(console.error);
```

> پروژه کامل قطعه کد فوق در [گیت‌هاب لیارا](https://github.com/liara-cloud/ai-stt-examples/tree/nodejs) قابل مشاهده و استفاده است.

### PHP

```php
<?php
// composer require openai-php/client vlucas/phpdotenv guzzlehttp/guzzle
require __DIR__ . '/vendor/autoload.php';

$dotenv = Dotenv\Dotenv::createImmutable(__DIR__);
$dotenv->load();

$client = OpenAI::factory()
    ->withApiKey($_ENV["LIARA_API_KEY"])
    ->withBaseUri($_ENV["BASE_URL"])
    ->make();

$audioPath = __DIR__ . "/" . $_ENV["AUDIO_FILE"];

if (!file_exists($audioPath)) {
    throw new Exception("Audio file not found: " . $audioPath);
}

$audioFile = fopen($audioPath, "r");

if ($audioFile === false) {
    throw new Exception("Unable to open audio file.");
}

$response = $client->audio()->transcribe([
    "model" => $_ENV["STT_MODEL_NAME"],
    "file" => $audioFile,
]);

echo $response->text;
```

> پروژه کامل قطعه کد فوق در [گیت‌هاب لیارا](https://github.com/liara-cloud/ai-stt-examples/tree/php) قابل مشاهده و استفاده است.

### Python

```py
# pip install openai python-dotenv

import os

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

client = OpenAI(
    api_key=os.getenv("LIARA_API_KEY"),
    base_url=os.getenv("BASE_URL"),
)

with open(os.getenv("AUDIO_FILE"), "rb") as audio_file:
    transcription = client.audio.transcriptions.create(
        model=os.getenv("STT_MODEL_NAME"),
        file=audio_file,
    )

print(transcription.text)
```

> پروژه کامل قطعه کد فوق در [گیت‌هاب لیارا](https://github.com/liara-cloud/ai-stt-examples/tree/python) قابل مشاهده و استفاده است.

### .NET

```cs
// dotnet add package DotNetEnv
using System.Net.Http.Headers;
using System.Text.Json;
using DotNetEnv;

Env.Load();

var baseUrl = Environment.GetEnvironmentVariable("BASE_URL")
    ?? throw new Exception("BASE_URL is not defined.");

var apiKey = Environment.GetEnvironmentVariable("LIARA_API_KEY")
    ?? throw new Exception("LIARA_API_KEY is not defined.");

var modelName = Environment.GetEnvironmentVariable("STT_MODEL_NAME")
    ?? throw new Exception("STT_MODEL_NAME is not defined.");

var audioFile = Environment.GetEnvironmentVariable("AUDIO_FILE")
    ?? throw new Exception("AUDIO_FILE is not defined.");

var audioPath = Path.GetFullPath(audioFile);

if (!File.Exists(audioPath))
{
    throw new FileNotFoundException(
        $"Audio file not found: {audioPath}"
    );
}

var extension = Path.GetExtension(audioPath).ToLowerInvariant();
var fileName = Path.GetFileName(audioPath);

var mimeType = extension switch
{
    ".mp3" => "audio/mpeg",
    ".wav" => "audio/wav",
    ".flac" => "audio/flac",
    ".m4a" => "audio/mp4",
    ".ogg" => "audio/ogg",
    ".webm" => "audio/webm",
    ".aac" => "audio/aac",
    _ => throw new Exception(
        $"Unsupported audio format: {extension}"
    )
};

Console.WriteLine($"File: {fileName}");
Console.WriteLine($"Format: {extension}");
Console.WriteLine($"MIME type: {mimeType}");
Console.WriteLine($"Size: {new FileInfo(audioPath).Length} bytes");

using var client = new HttpClient();

client.DefaultRequestHeaders.Authorization =
    new AuthenticationHeaderValue(
        "Bearer",
        apiKey
    );

using var form = new MultipartFormDataContent();

form.Add(
    new StringContent(modelName),
    "model"
);

await using var audioStream = File.OpenRead(audioPath);

using var fileContent = new StreamContent(audioStream);

fileContent.Headers.ContentType =
    new MediaTypeHeaderValue(mimeType);

form.Add(
    fileContent,
    "file",
    fileName
);

var url =
    $"{baseUrl.TrimEnd('/')}/audio/transcriptions";

var response = await client.PostAsync(
    url,
    form
);

var result = await response.Content.ReadAsStringAsync();

if (!response.IsSuccessStatusCode)
{
    Console.WriteLine($"HTTP {(int)response.StatusCode}");
    Console.WriteLine(result);

    return;
}

using var json = JsonDocument.Parse(result);

if (json.RootElement.TryGetProperty(
    "text",
    out var text
))
{
    Console.WriteLine(text.GetString());
}
else
{
    Console.WriteLine(result);
}
```

> پروژه کامل قطعه کد فوق در [گیت‌هاب لیارا](https://github.com/liara-cloud/ai-stt-examples/tree/dotnet) قابل مشاهده و استفاده است.

### Go

```bash
// go get github.com/openai/openai-go/v3 github.com/joho/godotenv

package main

import (
	"context"
	"fmt"
	"os"
	"path/filepath"
	"strings"

	"github.com/joho/godotenv"
	"github.com/openai/openai-go/v3"
	"github.com/openai/openai-go/v3/option"
)

func main() {
	err := godotenv.Load()
	if err != nil {
		panic("Error loading .env file")
	}

	baseURL := os.Getenv("BASE_URL")
	apiKey := os.Getenv("LIARA_API_KEY")
	modelName := os.Getenv("STT_MODEL_NAME")
	audioFilePath := os.Getenv("AUDIO_FILE")

	audioFile, err := os.Open(audioFilePath)
	if err != nil {
		panic(err)
	}
	defer audioFile.Close()

	fileName := filepath.Base(audioFilePath)
	extension := strings.ToLower(filepath.Ext(fileName))

	var mimeType string

	switch extension {
	case ".mp3":
		mimeType = "audio/mpeg"
	case ".wav":
		mimeType = "audio/wav"
	case ".flac":
		mimeType = "audio/flac"
	case ".m4a":
		mimeType = "audio/mp4"
	case ".ogg":
		mimeType = "audio/ogg"
	case ".webm":
		mimeType = "audio/webm"
	case ".aac":
		mimeType = "audio/aac"
	default:
		panic("Unsupported audio format: " + extension)
	}

	fmt.Println("File:", fileName)
	fmt.Println("MIME type:", mimeType)

	client := openai.NewClient(
		option.WithAPIKey(apiKey),
		option.WithBaseURL(baseURL),
	)

	file := openai.File(
		audioFile,
		fileName,
		mimeType,
	)

	transcription, err := client.Audio.Transcriptions.New(
		context.Background(),
		openai.AudioTranscriptionNewParams{
			Model: openai.AudioModel(modelName),
			File:  file,
		},
	)

	if err != nil {
		panic(err)
	}

	fmt.Println(transcription.Text)
}
```

> پروژه کامل قطعه کد فوق در [گیت‌هاب لیارا](https://github.com/liara-cloud/ai-stt-examples/tree/go) قابل مشاهده و استفاده است.

در قطعه کدهای فوق، به‌جای `BASE_URL`، آدرس سرویس هوش مصنوعی خود را قرار دهید و به‌جای `LIARA_API_KEY`، کلید API خود را وارد کنید. همچنین، به‌جای `STT_MODEL_NAME`، نام مدل STT و به‌جای `AUDIO_FILE`، نام یا مسیر فایل صوتی موردنظر برای تبدیل گفتار به متن را قرار دهید.

## اتصال به مدل های تولید ویدیو

برای کار با مدل‌های تولید ویدیو، می‌توانید از ماژول `openai` استفاده کنید. در ادامه، مثال‌های استفاده از مدل‌های تولید ویدیو آمده است: 

### JavaScript

```js
require('dotenv').config();

const OpenAI = require('openai');
const { writeFile } = require('fs/promises');

const openai = new OpenAI({
    baseURL: process.env.BASE_URL,
    apiKey: process.env.LIARA_API_KEY,
    timeout: 660000,
    maxRetries: 0,
});

async function main() {
    const result = await openai.post('/videos', {
        body: {
            model: process.env.VIDEO_MODEL_NAME,
            prompt: 'A cat walking on a beach at sunset',
        },
    });

    console.log('Generation result:', result);
    console.log('Total cost (Toman):', result.usage?.total_cost_toman);

    if (!result.liara_video_url) {
        throw new Error('Video URL not found in the response.');
    }

    const videoURL = new URL(
        result.liara_video_url,
        new URL(process.env.BASE_URL).origin
    );

    if (videoURL.origin !== new URL(process.env.BASE_URL).origin) {
        throw new Error('Unexpected video download origin.');
    }

    const video = await openai.get(videoURL.href).asResponse();

    await writeFile(
        'output.mp4',
        Buffer.from(await video.arrayBuffer())
    );

    console.log('Video saved successfully: output.mp4');
}

main().catch((error) => {
    console.error('Error:', error.message);
    process.exitCode = 1;
});
```

> پروژه کامل قطعه کد فوق در [گیت‌هاب لیارا](https://github.com/liara-cloud/video-generation-models-examples/tree/nodejs) قابل مشاهده و استفاده است.

### PHP

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use Dotenv\Dotenv;
use GuzzleHttp\Client;
use GuzzleHttp\Psr7\Uri;
use GuzzleHttp\Psr7\UriResolver;
use OpenAI\Transporters\HttpTransporter;
use OpenAI\ValueObjects\ApiKey;
use OpenAI\ValueObjects\Transporter\BaseUri;
use OpenAI\ValueObjects\Transporter\Headers;
use OpenAI\ValueObjects\Transporter\Payload;
use OpenAI\ValueObjects\Transporter\QueryParams;

set_time_limit(0);

try {
    $dotenv = Dotenv::createImmutable(__DIR__);
    $dotenv->load();

    $dotenv->required([
        'BASE_URL',
        'LIARA_API_KEY',
        'VIDEO_MODEL_NAME'
    ])->notEmpty();

    $baseURL = rtrim($_ENV['BASE_URL'], '/');
    $apiKey = $_ENV['LIARA_API_KEY'];
    $model = $_ENV['VIDEO_MODEL_NAME'];

    $httpClient = new Client([
        'timeout' => 660,
        'connect_timeout' => 30,
        'allow_redirects' => false,
        'http_errors' => true
    ]);

    $headers = Headers::withAuthorization(
        ApiKey::from($apiKey)
    );

    $openai = new HttpTransporter(
        $httpClient,
        BaseUri::from($baseURL),
        $headers,
        QueryParams::create(),
        fn ($request) => $httpClient->send(
            $request,
            ['stream' => true]
        )
    );

    $response = $openai->requestObject(
        Payload::create('videos', [
            'model' => $model,
            'prompt' => 'a man dancing in the rain, cinematic lighting',
        ])
    );

    $result = $response->data();

    echo json_encode(
        $result,
        JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES
    ) . PHP_EOL;

    echo 'Cost (Toman): ' .
        ($result['usage']['total_cost_toman'] ?? 'Unknown') .
        PHP_EOL;

    if (empty($result['liara_video_url'])) {
        throw new RuntimeException('Video URL not found.');
    }

    $baseUri = new Uri($baseURL);

    $origin = $baseUri
        ->withPath('')
        ->withQuery('')
        ->withFragment('');

    $videoURL = UriResolver::resolve(
        $origin->withPath('/'),
        new Uri($result['liara_video_url'])
    );

    if (
        $videoURL->getScheme() !== $origin->getScheme() ||
        $videoURL->getHost() !== $origin->getHost() ||
        $videoURL->getPort() !== $origin->getPort() ||
        $videoURL->getUserInfo() !== ''
    ) {
        throw new RuntimeException('Unexpected download origin.');
    }

    $downloadClient = new HttpTransporter(
        $httpClient,
        BaseUri::from((string) $origin),
        $headers,
        QueryParams::create(),
        fn ($request) => $httpClient->send(
            $request,
            ['stream' => true]
        )
    );

    $resource = ltrim($videoURL->getPath(), '/');

    if ($videoURL->getQuery() !== '') {
        $resource .= '?' . $videoURL->getQuery();
    }

    $video = $downloadClient->requestStream(
        Payload::list($resource)
    );

    if ($video->getStatusCode() !== 200) {
        throw new RuntimeException('Video download failed.');
    }

    $body = $video->getBody();
    $tempPath = __DIR__ . '/output.mp4.part';
    $outputPath = __DIR__ . '/output.mp4';

    try {
        $file = fopen($tempPath, 'wb');

        if ($file === false) {
            throw new RuntimeException('Cannot open output file.');
        }

        try {
            while (!$body->eof()) {
                $chunk = $body->read(8192);

                if (fwrite($file, $chunk) !== strlen($chunk)) {
                    throw new RuntimeException('Cannot write video.');
                }
            }
        } finally {
            fclose($file);
        }

        if (!rename($tempPath, $outputPath)) {
            throw new RuntimeException('Cannot save video.');
        }
    } finally {
        $body->close();

        if (is_file($tempPath)) {
            unlink($tempPath);
        }
    }

    echo 'Video saved: output.mp4' . PHP_EOL;

} catch (Throwable $error) {
    fwrite(STDERR, 'Error: ' . $error->getMessage() . PHP_EOL);
    exit(1);
}
```

> پروژه کامل قطعه کد فوق در [گیت‌هاب لیارا](https://github.com/liara-cloud/video-generation-models-examples/tree/php) قابل مشاهده و استفاده است.

### Python

```py
import os
import json

from pathlib import Path
from urllib.parse import urljoin, urlsplit
from dotenv import load_dotenv
from openai import OpenAI, DefaultHttpxClient

load_dotenv()

client = OpenAI(
    base_url=os.environ["BASE_URL"],
    api_key=os.environ["LIARA_API_KEY"],
    timeout=660.0,
    max_retries=0,
    http_client=DefaultHttpxClient(
        follow_redirects=False
    ),
)


def main():
    result = client.post(
        "/videos",
        cast_to=dict,
        body={
            "model": os.environ["VIDEO_MODEL_NAME"],
            "prompt": "A cat fighting a dog on stage",
        },
    )

    print(json.dumps(result, indent=4))

    print(
        "Cost (Toman):",
        (result.get("usage") or {}).get("total_cost_toman")
    )

    video_path = result.get("liara_video_url")

    if not video_path:
        raise RuntimeError("Video URL not found.")

    base = urlsplit(os.environ["BASE_URL"])
    origin = f"{base.scheme}://{base.netloc}"
    video_url = urljoin(origin + "/", video_path)

    target = urlsplit(video_url)

    if (
        target.scheme != base.scheme
        or target.netloc != base.netloc
    ):
        raise RuntimeError("Unexpected video download origin.")

    video = client.get(
        video_url,
        cast_to=bytes,
    )

    Path("output.mp4").write_bytes(video)

    print("Video saved: output.mp4")


if __name__ == "__main__":
    try:
        main()
    except Exception as error:
        print(f"Error: {error}")
        raise SystemExit(1)
    finally:
        client.close()
```

> پروژه کامل قطعه کد فوق در [گیت‌هاب لیارا](https://github.com/liara-cloud/video-generation-models-examples.git) قابل مشاهده و استفاده است.

### .NET

```cs
#pragma warning disable OPENAI001

using OpenAI;
using OpenAI.Videos;
using System.ClientModel;
using System.ClientModel.Primitives;
using System.Text.Json;
using System.Net.Http.Headers;
using dotenv.net;

DotEnv.Load();

try
{
    string baseURL = GetEnv("BASE_URL").TrimEnd('/');
    string apiKey = GetEnv("LIARA_API_KEY");
    string model = GetEnv("VIDEO_MODEL_NAME");

    OpenAIClient openai = new(
        new ApiKeyCredential(apiKey),
        new OpenAIClientOptions
        {
            Endpoint = new Uri(baseURL),
            NetworkTimeout = TimeSpan.FromSeconds(660),
            RetryPolicy = new ClientRetryPolicy(maxRetries: 0)
        }
    );

    VideoClient client = openai.GetVideoClient();

    var payload = new
    {
        model = model,
        prompt = "A cat walking on a beach at sunset"
    };

    using BinaryContent content = BinaryContent.Create(
        BinaryData.FromObjectAsJson(payload)
    );

    ClientResult response = await client.CreateVideoAsync(
        content,
        "application/json"
    );

    BinaryData rawResponse = response.GetRawResponse().Content;

    using JsonDocument document = JsonDocument.Parse(
        rawResponse.ToString()
    );

    JsonElement result = document.RootElement;

    Console.WriteLine(JsonSerializer.Serialize(
        result,
        new JsonSerializerOptions
        {
            WriteIndented = true
        }
    ));

    if (
        result.TryGetProperty("usage", out var usage) &&
        usage.ValueKind == JsonValueKind.Object &&
        usage.TryGetProperty("total_cost_toman", out var cost)
    )
    {
        Console.WriteLine($"Cost (Toman): {cost}");
    }

    if (
        !result.TryGetProperty("liara_video_url", out var videoPath) ||
        videoPath.ValueKind != JsonValueKind.String ||
        string.IsNullOrWhiteSpace(videoPath.GetString())
    )
    {
        throw new Exception("Video URL not found.");
    }

    Uri origin = new Uri(
        new Uri(baseURL).GetLeftPart(UriPartial.Authority)
    );

    Uri videoURL = new Uri(origin, videoPath.GetString()!);

    if (
        videoURL.Host != origin.Host ||
        videoURL.Scheme != origin.Scheme ||
        videoURL.Port != origin.Port ||
        !string.IsNullOrEmpty(videoURL.UserInfo)
    )
    {
        throw new Exception("Unexpected video download origin.");
    }

    using var handler = new HttpClientHandler
    {
        AllowAutoRedirect = false
    };

    using var httpClient = new HttpClient(handler)
    {
        Timeout = TimeSpan.FromSeconds(660)
    };

    httpClient.DefaultRequestHeaders.Authorization =
        new AuthenticationHeaderValue("Bearer", apiKey);

    using var cancellation = new CancellationTokenSource(
        TimeSpan.FromSeconds(660)
    );

    using var video = await httpClient.GetAsync(
        videoURL,
        HttpCompletionOption.ResponseHeadersRead,
        cancellation.Token
    );

    video.EnsureSuccessStatusCode();

    string outputPath = Path.GetFullPath("output.mp4");
    string tempPath = outputPath + ".part";

    try
    {
        await using (var file = File.Create(tempPath))
        {
            await video.Content.CopyToAsync(
                file,
                cancellation.Token
            );
        }

        File.Move(tempPath, outputPath, overwrite: true);
    }
    finally
    {
        if (File.Exists(tempPath))
        {
            File.Delete(tempPath);
        }
    }

    Console.WriteLine($"Video saved: {outputPath}");
}
catch (Exception error)
{
    Console.Error.WriteLine($"Error: {error.Message}");
    Environment.ExitCode = 1;
}

static string GetEnv(string name)
{
    string? value = Environment.GetEnvironmentVariable(name);

    if (string.IsNullOrWhiteSpace(value))
    {
        throw new Exception($"Missing environment variable: {name}");
    }

    return value;
}
```

> پروژه کامل قطعه کد فوق در [گیت‌هاب لیارا](https://github.com/liara-cloud/video-generation-models-examples/tree/dotnet) قابل مشاهده و استفاده است.

### Go

```bash
package main

import (
	"context"
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"net/url"
	"os"
	"strings"
	"time"

	"github.com/joho/godotenv"
	"github.com/openai/openai-go/v3"
	"github.com/openai/openai-go/v3/option"
)

func main() {
	if err := godotenv.Load(); err != nil {
		log.Fatal("Error loading .env file: ", err)
	}

	baseURL := getEnv("BASE_URL")
	apiKey := getEnv("LIARA_API_KEY")
	model := getEnv("VIDEO_MODEL_NAME")

	base, err := url.Parse(baseURL)
	if err != nil || base.Scheme != "https" || base.Host == "" || base.User != nil {
		log.Fatal("Invalid Base URL")
	}

	httpClient := &http.Client{
		Timeout: 660 * time.Second,
		CheckRedirect: func(req *http.Request, via []*http.Request) error {
			return http.ErrUseLastResponse
		},
	}

	client := openai.NewClient(
		option.WithBaseURL(strings.TrimRight(baseURL, "/")+"/"),
		option.WithAPIKey(apiKey),
		option.WithRequestTimeout(660*time.Second),
		option.WithMaxRetries(0),
		option.WithHTTPClient(httpClient),
	)

	prompt := `A cinematic 30-second action sequence in a misty Japanese wetland. An orange tabby cat with a white chest, white paws, and intense green-gold eyes wears a traditional woven straw conical kasa hat and a small katana strapped diagonally across its back with a leather harness. A thin stalk of dry reed hangs from its mouth like a toothpick. Overcast gray sky, dense tall beige reeds, moss-covered rocks, damp earth, light fog, muted earthy palette, filmic grain, shallow depth of field, motion blur on fast movement.

Opening close-up: the cat sits in profile on a mossy rock, hat low over its eyes, looking off to the side. It slowly turns its head to face the camera with a calm, knowing stare.

Cut to a tracking shot as the cat walks then sprints toward camera from behind a large mossy boulder, hat bouncing, tail up, reeds parting.

Two black-clad ninjas in full face-covering outfits appear in the reeds. The cat weaves between them at high speed, sword flashing, kicking up dirt and leaves. Low-angle ground-level shots with heavy motion blur as the cat dashes past.

The cat drops low and sprints through a dense bamboo-like reed tunnel, hat almost covering its face, then bursts out and leaps high into the air, body stretched, sword on its back, spinning against the gray sky.

Mid-air flips and corkscrew jumps through tall swaying reeds. One shot from below as the cat silhouettes against the overcast sky. Another as it twists and lands rolling on the wet grass.

A ninja swings a katana; the cat dodges in mid-air, hat flying slightly off-center. Quick cuts of the cat running, sliding, leaping again.

The cat soars high one last time and lands on the bow of a small dark wooden rowboat floating on a still, misty lake. Ripples spread. Several ninjas leap from the reed bank toward the boat in dramatic slow-motion, swords drawn, bodies mid-jump.

The cat lands in a low, wide stance on the wet wooden planks, front paws planted, staring straight into the camera. Hat slightly tilted. It then walks slowly and confidently forward along the center of the boat toward the lens, sword still on its back, expression unreadable and slightly menacing. Background reeds and fogged water. Distant ninjas splash or fall behind it.

Cinematic camera work throughout: mix of locked-off portraits, low tracking shots, handheld chase energy, dramatic low angles, overhead flips, and a final slow push-in on the cat’s face. Natural overcast lighting, soft fog, wet surfaces, photorealistic fur and fabric texture, 24fps film look, slightly desaturated, epic yet slightly absurd tone. No dialogue, only wind, rustling reeds, splashes, and distant sword sounds.`

	payload := map[string]any{
		"model":  model,
		"prompt": prompt,
	}

	var result map[string]any

	err = client.Post(
		context.Background(),
		"videos",
		payload,
		&result,
	)
	if err != nil {
		log.Fatal("Video generation failed: ", err)
	}

	formatted, err := json.MarshalIndent(result, "", "    ")
	if err != nil {
		log.Fatal(err)
	}

	fmt.Println(string(formatted))

	if usage, ok := result["usage"].(map[string]any); ok {
		fmt.Println("Cost (Toman):", usage["total_cost_toman"])
	}

	videoPath, ok := result["liara_video_url"].(string)
	if !ok || videoPath == "" {
		log.Fatal("Video URL not found.")
	}

	origin := &url.URL{
		Scheme: base.Scheme,
		Host:   base.Host,
		Path:   "/",
	}

	videoURL, err := origin.Parse(videoPath)
	if err != nil {
		log.Fatal("Invalid video URL: ", err)
	}

	if videoURL.Scheme != origin.Scheme || videoURL.Host != origin.Host || videoURL.User != nil {
		log.Fatal("Unexpected video download origin.")
	}

	var video []byte
	var response *http.Response

	err = client.Get(
		context.Background(),
		videoURL.RequestURI(),
		nil,
		&video,
		option.WithBaseURL(origin.String()),
		option.WithHeader("Accept", "video/mp4"),
		option.WithResponseInto(&response),
	)
	if err != nil {
		log.Fatal("Video download failed: ", err)
	}

	if response == nil || response.StatusCode != http.StatusOK {
		log.Fatal("Unexpected video download status.")
	}

	if len(video) == 0 {
		log.Fatal("Downloaded video is empty.")
	}

	err = os.WriteFile("output.mp4", video, 0644)
	if err != nil {
		log.Fatal("Could not save video: ", err)
	}

	fmt.Println("Video saved: output.mp4")
}

func getEnv(name string) string {
	value := strings.TrimSpace(os.Getenv(name))
	if value == "" {
		log.Fatal("Missing environment variable: ", name)
	}
	return value
}
```

> پروژه کامل قطعه کد فوق در [گیت‌هاب لیارا](https://github.com/liara-cloud/ai-stt-examples/blob/go) قابل مشاهده و استفاده است.

در قطعه کدهای فوق، به‌جای `BASE_URL`، آدرس سرویس هوش مصنوعی خود را قرار دهید و به‌جای `LIARA_API_KEY`، کلید API خود را وارد کنید. همچنین، به‌جای `VIDEO_MODEL_NAME`، نام مدل تولید ویدیوی خود را قرار دهید.

## all links

[All links of docs](https://docs.liara.ir/all-links-llms.txt)
