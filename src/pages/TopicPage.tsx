import { Link, useParams } from 'react-router-dom'
import AppBar from '@/components/AppBar'
import { getSubjectBySlug } from '@/content/subjects'
import { oopLessons } from '@/content/oopLessons'
import { dbmsLessons } from '@/content/dbmsLessons'
import { systemDesignLessons } from '@/content/systemDesignLessons'



function renderCodeBlock(code: string, language?: string) {
  return (
    <div className="my-4 rounded-lg overflow-hidden">
      <div className="bg-gray-800 dark:bg-gray-900 px-4 py-2 text-xs text-gray-400 font-mono">
        {language || 'code'}
      </div>
      <pre className="bg-gray-900 dark:bg-black text-gray-100 p-4 overflow-x-auto">
        <code className="text-sm font-mono">{code}</code>
      </pre>
    </div>
  )
}




function renderLessonContent(lesson: typeof oopLessons[string]) {
  return (
    <div className="space-y-8">
      {/* Introduction */}
      <div>
        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
          {lesson.introduction}
        </p>
      </div>

      {/* Sections */}
      {lesson.sections.map((section, index) => (
        <div key={index} className="space-y-3">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2">
            {section.heading}
          </h2>
          {Array.isArray(section.content) ? (
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              {section.content.map((item, i) => (
                <li key={i} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              {section.content}
            </p>
          )}
          {section.codeExample && (
            <div className="mt-4">
              {renderCodeBlock(section.codeExample, section.language)}
            </div>
          )}
        </div>
      ))}

      {/* Key Points */}
      {lesson.keyPoints.length > 0 && (
        <div className="bg-primary-50 dark:bg-primary-900/20 border-l-4 border-primary-500 dark:border-primary-400 p-4 rounded-r-lg">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
            Key Points
          </h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
            {lesson.keyPoints.map((point, index) => (
              <li key={index} className="leading-relaxed">
                {point}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Summary */}
      <div className="bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
          Summary
        </h3>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          {lesson.summary}
        </p>
      </div>
    </div>
  )
}





export default function TopicPage() {
  const { subjectSlug, topicSlug } = useParams()

  const subject = subjectSlug ? getSubjectBySlug(subjectSlug) : undefined
  const topic = subject?.topics.find((t) => t.slug === topicSlug)

  if (!subject || !topic) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <AppBar />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 text-center">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Topic not found
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              The topic you're looking for doesn't exist (yet).
            </p>
            <Link
              to="/"
              className="inline-flex items-center justify-center px-6 py-2 bg-primary-600 dark:bg-primary-500 text-white rounded-lg hover:bg-primary-700 dark:hover:bg-primary-600 font-medium transition-colors"
            >
              Go back home
            </Link>
          </div>
        </main>
      </div>
    )
  }

  // Check if this is an OOP topic with comprehensive content
  let lessonContent = undefined;


      switch(subject.slug){
        case 'object-oriented-programming':
          lessonContent = oopLessons[topic.slug]
          console.log("oops slug",subject.slug);
          break;

        case 'database-management-system':
          lessonContent = dbmsLessons[topic.slug];
          console.log("dbms slug",subject.slug);
          break;

        case 'system-design':
          lessonContent = systemDesignLessons[topic.slug];
          console.log("system design slug",subject.slug);
          break;

        default:
          console.log("no matching subject slug");
          break;
      }

      console.log("this is the topic slug",topic.slug);
      // console.log("this is the topic",topic);
      console.log("this is the subject slug",subject.slug);
      console.log("this is the lessonContent",lessonContent);
      // console.log("this is the type of lessonContent", typeof lessonContent);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <AppBar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-6 text-sm text-gray-600 dark:text-gray-400">
          <Link
            to="/"
            className="hover:text-primary-700 dark:hover:text-primary-400"
          >
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 dark:text-gray-100 font-medium">
            {subject.title}
          </span>
          <span className="mx-2">/</span>
          <span className="text-gray-900 dark:text-gray-100 font-medium">
            {topic.title}
          </span>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            {lessonContent?.title || topic.title}
          </h1>

          {lessonContent ? (
            renderLessonContent(lessonContent)
          ) : (
            <div className="space-y-4">
              <p className="text-gray-600 dark:text-gray-300">
                This is the dedicated page for <b>{topic.title}</b> under{' '}
                <b>{subject.title}</b>. Detailed notes for this topic will be
                added soon.
              </p>
              <div className="bg-primary-50 dark:bg-primary-900/20 border-l-4 border-primary-500 dark:border-primary-400 p-4 rounded-r-lg">
                <p className="text-primary-800 dark:text-primary-200 font-medium">
                  Content coming soon...
                </p>
              </div>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
            <Link
              to="/"
              className="inline-flex items-center justify-center px-5 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 font-medium transition text-gray-700 dark:text-gray-300"
            >
              ← Back to subjects
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
