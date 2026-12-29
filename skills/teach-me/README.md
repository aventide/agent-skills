# Teach Me

**Follow your curiosity and finish the lesson you came for.**

Explore a topic or trace a feature through a codebase with a conversational tutor. The agent gives you something to reason about, answers questions along the way and brings you back to the idea you wanted to understand.

The included version is tailored to Alex. You can try it immediately or [make your own](#make-your-own).

## Try a lesson

With `teach-me` loaded, ask your agent for a lesson.

> Use teach-me to show me why GraphQL exists. I know REST. Why can’t we just add more query parameters?

The agent might start with a designer asking for one more field on a profile screen. You get to reason through what that request costs the team and whether your existing API could handle it.

## Make your own

Open this repository in an agent and send this message.

> Read `skills/teach-me/PERSONALIZE.md` and help me create my own Teach Me skill.

In a chat without file access, paste the contents of [PERSONALIZE.md](PERSONALIZE.md) as your first message. You can start without installing anything.

The agent asks about a time you got absorbed in learning, tries different ways of teaching you and tests what worked on a topic you pick. You can ask for a draft early. Say **pause** to get a Markdown checkpoint. To resume with another agent, give it the prompt and your checkpoint together.

You'll get a standalone `teach-me-personal/SKILL.md`. If you're working in chat, save the final Markdown under that path. Copy just the `teach-me-personal` folder into your agent’s skills directory and keep the setup notes private. Ask for `teach-me-personal` in a fresh chat to try your version.

## How a lesson works

The included skill starts with a small goal and something familiar. A lesson might begin with a decision, a prediction or a walkthrough. You can interrupt at any point.

| Message | Result |
| --- | --- |
| “Why did cities grow along rivers despite the flood risk?” | Weigh the trade-offs facing someone choosing a settlement site. |
| “What happens when I click Save in this repo?” | Trace one action through the actual files and functions in a read-only walkthrough. |
| “Wait, what does that term mean?” | Clear up the missing detail and return to the unfinished question. |
| “Could we do this a simpler way?” | Compare both approaches on the same problem. |
| “Pause here and give me a checkpoint.” | Get a short summary with the next step to bring into another chat. |

## Updating your skill

After a lesson, tell the agent what helped and when to use it again. For example, “The diagram helped me follow the sequence. When we trace a request through several services, show the diagram before the code. Update my personal skill to remember that.”

## Maintenance

- [Agent instructions for the included version](SKILL.md)
- [Personalization prompt](PERSONALIZE.md)
- [Repository installation instructions](../../README.md#install) for the included skills
