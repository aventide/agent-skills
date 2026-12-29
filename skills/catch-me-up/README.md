# Catch Me Up

**Get back to the point where you can make the next change yourself.**

You remember moving something out of the monorepo. You don't remember what the new service owns, where the old code went or which parts of the plan actually shipped. Start with the part you remember.

> $catch-me-up on the project where we pulled receipt emails out of checkout. I've forgotten how it works.

The agent looks for the old caller and the new delivery path. In a project that moved email to a queue, it might start here.

> Checkout used to send the receipt before returning. Now it puts a job on a queue. Let's follow one payment through the worker, then look at what happens when delivery fails.
>
> If the worker stops for ten minutes, what do you expect the customer to see?

Answer, ask to see the code, challenge the design or say “I have no idea.” The walkthrough adjusts as you go.

## Choose a scope

| Try | What the agent investigates |
| --- | --- |
| `$catch-me-up` | The current repo and recent work. If several projects fit, you get a short choice. |
| `$catch-me-up on this whole repo` | The major components and how they work together. |
| `$catch-me-up on apps/desktop since Monday` | Changes in the desktop app and the dependencies needed to explain them. |
| `$catch-me-up on my last five PRs` | Your contributions grouped by the problems they solved. |
| `$catch-me-up on my part of this initiative` | The work behind a link, ID or description you supply, narrowed to your role. |

The agent uses the evidence it can access. A pasted excerpt works when a tool or service is unavailable. The walkthrough is read-only by default. Say **pause** for a copyable checkpoint. Bring it to a fresh chat with the skill to resume.

## Make your own

The included version uses Alex's teaching preferences. You can use it directly, borrow your own Teach Me preferences for one session, or create a standalone personal version.

For a single session, try “Use my personal Teach Me preferences for this catch-up” and point the agent to your file or paste the relevant parts.

For a reusable version, open the repo in your agent and send this message.

> Read `skills/catch-me-up/PERSONALIZE.md` and help me create my own Catch Me Up skill.

In a chat without file access, paste [the setup prompt](PERSONALIZE.md). It asks whether you already have your own Teach Me skill. If you do, it tries your teaching preferences on a walkthrough and asks what to adjust. Otherwise it starts from a time you had to get back into a project. You can use a fictional example, pause or ask for a draft at any time.

You'll get a standalone `catch-me-up-personal/SKILL.md`. Copy just the `catch-me-up-personal` folder into your agent's skills directory and keep the setup notes private. Try `$catch-me-up-personal on this branch` in a fresh chat. Neither version requires Teach Me or a particular integration.

## Files

- [Included skill](SKILL.md)
- [Personalization prompt](PERSONALIZE.md)
- [Repository installation instructions](../../README.md#install)
