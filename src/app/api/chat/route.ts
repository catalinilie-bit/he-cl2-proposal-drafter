import { NextRequest } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { buildSystemPrompt } from '@/lib/system-prompt';

export const maxDuration = 60;

export async function POST(request: NextRequest) {
  const { messages, phase, selectedTopic, apiKey } = await request.json();

  if (!apiKey) {
    return Response.json({ error: 'API key is required. Please set your Anthropic API key in Settings.' }, { status: 400 });
  }

  const client = new Anthropic({ apiKey });
  const systemPrompt = buildSystemPrompt(phase, selectedTopic);

  try {
    const response = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 8192,
      system: systemPrompt,
      messages: messages.map((m: { role: string; content: string }) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      })),
    });

    const textContent = response.content.find(c => c.type === 'text');
    return Response.json({
      content: textContent?.text || '',
      usage: response.usage,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return Response.json({ error: message }, { status: 500 });
  }
}
