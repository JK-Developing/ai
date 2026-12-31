import os
from openai import OpenAI

client = OpenAI(
    base_url="https://ai-gateway.example.internal/v1",
    api_key=os.environ["GATEWAY_KEY"],  # the team's virtual key
)

answer = client.chat.completions.create(
    model="general-chat",  # an alias, not a provider model name
    messages=[{"role": "user", "content": "Summarise this contract."}],
)
print(answer.choices[0].message.content)
