# Agent Hub Test Script

$baseUrl = "http://localhost:3002"

Write-Host "`n--- 1. Health Check ---" -ForegroundColor Cyan
try {
    $health = Invoke-RestMethod -Uri "$baseUrl/health" -Method Get
    Write-Host "Status: $($health.status) - $($health.service)" -ForegroundColor Green
} catch {
    Write-Host "Error connecting to server. Is it running?" -ForegroundColor Red
}

Write-Host "`n--- 2. Registering Agent ---" -ForegroundColor Cyan
$agentPayload = @{
    id = "sub-agent-01"
    url = "http://localhost:4000/dispatch"
    capabilities = @("emergency_response", "alert")
} | ConvertTo-Json

try {
    $reg = Invoke-RestMethod -Uri "$baseUrl/api/webhook/agents/register" -Method Post -Body $agentPayload -ContentType "application/json"
    Write-Host "Response: $($reg.message)" -ForegroundColor Green
} catch {
    Write-Host "Registration failed: $_" -ForegroundColor Red
}

Write-Host "`n--- 3. Sending Webhook Task ---" -ForegroundColor Cyan
$webhookPayload = @{
    agentId = "sub-agent-01"
    text = "Emergency Alert: High water levels detected"
    taskType = "emergency_response"
} | ConvertTo-Json

try {
    $dispatch = Invoke-RestMethod -Uri "$baseUrl/api/webhook/incoming" -Method Post -Body $webhookPayload -ContentType "application/json"
    Write-Host "Status: $($dispatch.status)" -ForegroundColor Green
    Write-Host "Message: $($dispatch.message)" -ForegroundColor Green
    Write-Host "Agent Result received." -ForegroundColor Yellow
} catch {
    Write-Host "Dispatch failed: $_" -ForegroundColor Red
}

Write-Host "`n--- Testing Conclusion ---" -ForegroundColor Magenta
