curl https://ai-gateway.example.internal/key/generate \
  -H "Authorization: Bearer $LITELLM_MASTER_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "key_alias": "legal-team",
    "models": ["general-chat", "confidential-chat"],
    "max_budget": 200,
    "budget_duration": "1mo",
    "rpm_limit": 60,
    "tpm_limit": 100000
  }'
