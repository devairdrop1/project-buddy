import Anthropic from '@anthropic-ai/sdk';
import { NextResponse } from 'next/server';

const client = new Anthropic();

export async function POST(req) {
  try {
    const { posts } = await req.json();

    const postsContext = posts.map((p) => ({
      author: p.author.name,
      college: p.author.college,
      content: p.content,
      isOpenToCollab: p.isOpenToCollab,
      attachedProject: p.attachedProject?.title || null,
    }));

    const message = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: `You are a smart feed summarizer for a student builder community. Here are the latest posts from the community:

${JSON.stringify(postsContext)}

Write a 3-bullet digest of what is happening in this feed. Each bullet is one punchy, specific sentence. Focus on: notable launches or milestones, who is open to collaborating, and what skills or topics are trending. Return ONLY a valid JSON array with no markdown fences: [{emoji: string, text: string}]. Use relevant emojis.`,
        },
      ],
    });

    const text = message.content[0].text
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();
    const bullets = JSON.parse(text);

    return NextResponse.json({ bullets });
  } catch (error) {
    console.error('Feed digest error:', error);
    return NextResponse.json(
      { error: 'Failed to generate digest' },
      { status: 500 }
    );
  }
}
