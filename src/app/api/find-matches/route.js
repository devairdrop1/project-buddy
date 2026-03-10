import Anthropic from '@anthropic-ai/sdk';
import { NextResponse } from 'next/server';

const client = new Anthropic();

export async function POST(req) {
  try {
    const { userProfile, projects } = await req.json();

    const message = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: `You are a collaboration matching expert for student builders. 
          
User profile: ${JSON.stringify(userProfile)}

Available projects: ${JSON.stringify(projects)}

Analyze the user's skills and interests against each project's needs. Return the top 3 best matches as ONLY a valid JSON array with no markdown fences: [{projectId: number, projectTitle: string, matchPercent: number, reason: string}]. The reason should be one sentence explaining the match based on specific skills or interests. Order by matchPercent descending. matchPercent should be between 80 and 98.`,
        },
      ],
    });

    const text = message.content[0].text
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();
    const matches = JSON.parse(text);

    return NextResponse.json({ matches });
  } catch (error) {
    console.error('Find matches error:', error);
    return NextResponse.json(
      { error: 'Failed to find matches' },
      { status: 500 }
    );
  }
}
