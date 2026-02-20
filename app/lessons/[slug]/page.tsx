import { notFound } from "next/navigation";
import { Metadata } from "next";
import { LessonLayout } from "@/components/layout/LessonLayout";
import { lessons, getLessonBySlug } from "@/lib/lessons";
import { getLessonContent } from "@/lib/lesson-content";

interface LessonPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return lessons.map((lesson) => ({
    slug: lesson.slug,
  }));
}

export async function generateMetadata({
  params,
}: LessonPageProps): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);

  if (!lesson) {
    return {
      title: "Lesson Not Found | Cursor for Designers",
    };
  }

  return {
    title: `${lesson.title} | Cursor for Designers`,
    description: lesson.description,
    openGraph: {
      title: `${lesson.title} | Cursor for Designers`,
      description: lesson.description,
    },
  };
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);
  const lessonContent = getLessonContent(slug);

  if (!lesson || !lessonContent) {
    notFound();
  }

  return (
    <LessonLayout
      slug={lesson.slug}
      number={lesson.number}
      title={lesson.title}
      description={lesson.description}
      duration={lesson.duration}
      learningGoal={lesson.learningGoal}
      tocItems={lessonContent.tocItems}
    >
      {lessonContent.content}
    </LessonLayout>
  );
}
