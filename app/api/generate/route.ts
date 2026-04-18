import { NextRequest, NextResponse } from 'next/server';
let _clientPromise: Promise<any> | null = null;
async function getClient() {
  if (!_clientPromise) { _clientPromise = (async () => { const { default: OpenAI } = await import('openai'); return new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: 'https://api.deepseek.com/v1' }); })(); }
  return _clientPromise;
}
export async function POST(req: NextRequest) {
  try {
    const { original_protocol, available_equipment, budget } = await req.json();
    const client = await getClient();
    const completion = await client.chat.completions.create({ model: 'deepseek-chat', messages: [{ role: 'user', content: `You are an expert laboratory scientist. Adapt and optimize the following lab protocol for the available equipment and budget constraints.

Original Protocol: ${original_protocol}
Available Equipment: ${available_equipment}
Budget Range: ${budget}

Provide:
1. Step-by-step adapted protocol with specific modifications
2. Substitutions for unavailable reagents or equipment with equivalents
3. Cost breakdown: estimated cost per experiment, cheapest alternatives
4. Timeline: total duration, which steps can be done in parallel
5. Critical control experiments to include
6. Common failure points and how to troubleshoot
7. Safety considerations (B SL/CSL ratings, waste disposal)
8. Expected yield/quality compared to original protocol
9. Scaling options (96-well vs 6-well, miniaturized versions)

Be specific with volumes, temperatures, times, and concentrations.` }] });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) { return NextResponse.json({ error: err.message }, { status: 500 }); }
}