import { COOKIE_NAME } from "@shared/const";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { searchJobs } from "./jobSearch";
import { answerResumeQuestion, conductInterview, createMotivationStory, createResumeFromUpload, retrieveResumeContext } from "./rag";
import { publicProcedure, router } from "./_core/trpc";

const resumeFileSchema = z.object({
  name: z.string().min(1).max(255),
  type: z.literal("application/pdf"),
  data: z.string().min(1).max(8_000_000),
});

function toProcedureError(error: unknown): TRPCError {
  return new TRPCError({ code: "BAD_REQUEST", message: error instanceof Error ? error.message : "The request could not be completed." });
}

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),
  career: router({
    health: publicProcedure.query(() => ({ status: "ready" as const })),
    resumeChat: publicProcedure
      .input(z.object({ question: z.string().min(1).max(5000), targetRole: z.string().max(250).default(""), skills: z.string().max(1000).default(""), resumeId: z.string().max(64).optional(), file: resumeFileSchema.optional() }))
      .mutation(async ({ input }) => {
        try {
          const created = input.file ? await createResumeFromUpload(input.file) : null;
          const resumeId = created?.resumeId ?? input.resumeId;
          if (!resumeId) throw new Error("Upload a PDF resume before starting the optimization chat.");
          const context = created?.chunks ? created.chunks.slice(0, 4) : await retrieveResumeContext(resumeId, input.question);
          const answer = await answerResumeQuestion({ question: input.question, targetRole: input.targetRole, skills: input.skills, context });
          return { answer, resumeId, sources: ["Uploaded resume"] };
        } catch (error) { throw toProcedureError(error); }
      }),
    jobsSearch: publicProcedure
      .input(z.object({ title: z.string().min(1).max(160), location: z.string().max(160).default(""), region: z.enum(["india", "international"]) }))
      .query(async ({ input }) => {
        try { return { jobs: await searchJobs(input) }; } catch (error) { throw toProcedureError(error); }
      }),
    interviewChat: publicProcedure
      .input(z.object({ resumeId: z.string().max(64).optional(), jobDescription: z.string().min(20).max(20000), message: z.string().min(1).max(5000) }))
      .mutation(async ({ input }) => {
        try {
          const context = input.resumeId ? await retrieveResumeContext(input.resumeId, input.message) : [];
          const reply = await conductInterview({ jobDescription: input.jobDescription, message: input.message, context });
          return { reply, sources: ["Target job description", ...(context.length ? ["Uploaded resume"] : [])] };
        } catch (error) { throw toProcedureError(error); }
      }),
    motivationStory: publicProcedure
      .input(z.object({ role: z.string().max(250).default(""), concern: z.string().min(3).max(3000) }))
      .mutation(async ({ input }) => {
        try { return await createMotivationStory(input.role, input.concern); } catch (error) { throw toProcedureError(error); }
      }),
  }),
});

export type AppRouter = typeof appRouter;
