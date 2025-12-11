import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    // 1. Get the destination URL
    const KESTRA_URL = process.env.KESTRA_WEBHOOK_URL || "http://localhost:8085/api/v1/executions/webhook/company.team/simple-recovery/mysecretkey";
    
    // 🕵️ DEBUGGER: Print where we are sending the signal
    console.log("------------------------------------------------");
    console.log("🚀 SENDING CRASH REPORT TO:", KESTRA_URL);
    console.log("------------------------------------------------");

    if (!KESTRA_URL) {
      console.error("❌ ERROR: KESTRA_WEBHOOK_URL is missing in .env.local");
      return NextResponse.json({ error: 'Configuration Error' }, { status: 500 });
    }

    // 2. Prepare the Payload (The Distress Signal)
    const payload = {
      error: "CRITICAL_FAILURE: Connection refused at /db/users",
      service: "frontend-node-01",
      timestamp: new Date().toISOString()
    };

    // 3. Send the Signal to Kestra (Via Ngrok)
    let kestraSuccess = false;
    try {
      const kestraResponse = await fetch(KESTRA_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (kestraResponse.ok) {
        console.log("✅ Signal received by Kestra!");
        kestraSuccess = true;
      } else {
        const errorText = await kestraResponse.text();
        console.error(`❌ Kestra rejected: ${kestraResponse.status} ${errorText}`);
      }
    } catch (error) {
      console.error(`❌ Kestra unavailable: ${error.message}`);
    }

    // 4. Return success to the Frontend (with simulated logs for the UI)
    const logs = kestraSuccess ? [
      `[${new Date().toISOString()}] 🚨 CRASH DETECTED in frontend-node-01`,
      `[${new Date().toISOString()}] 📡 Signal sent to Kestra Recovery Agent`,
      `[${new Date().toISOString()}] 🤖 AI Analysis: Infrastructure issue detected`,
      `[${new Date().toISOString()}] 🔄 Auto-recovery sequence initiated`,
      `[${new Date().toISOString()}] ✅ System recovered successfully`
    ] : [
      `[${new Date().toISOString()}] 🚨 CRASH DETECTED in frontend-node-01`,
      `[${new Date().toISOString()}] ⚠️ Kestra agent offline - using fallback mode`,
      `[${new Date().toISOString()}] 🔄 Local recovery sequence initiated`,
      `[${new Date().toISOString()}] ✅ System recovered in fallback mode`
    ];

    return NextResponse.json({ success: true, logs });

  } catch (error) {
    console.error("❌ Crash Simulation Failed:", error);
    
    // Fallback logs even if everything fails
    const fallbackLogs = [
      `[${new Date().toISOString()}] 🚨 CRASH DETECTED in frontend-node-01`,
      `[${new Date().toISOString()}] ❌ Recovery system unavailable`,
      `[${new Date().toISOString()}] 🔧 Manual intervention required`
    ];
    
    return NextResponse.json({ success: false, logs: fallbackLogs });
  }
}