import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import AppBar from '@/components/AppBar'
import { subjects } from '@/content/subjects'

export default function HomePage() {
  const [activeSubjectSlug, setActiveSubjectSlug] = useState(subjects[0].slug)

  const activeSubject = useMemo(
    () => subjects.find((s) => s.slug === activeSubjectSlug) ?? subjects[0],
    [activeSubjectSlug],
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <AppBar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Welcome to Prepal AI
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Master Computer Science fundamentals and prepare for your dream job
            with our comprehensive study materials
          </p>
        </div>

        {/* Subject Tabs */}
        <section className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
          {/* Tab Navigation */}
          <div className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
            <div className="flex overflow-x-auto scrollbar-hide">
              {subjects.map((subject) => (
                <button
                  key={subject.slug}
                  onClick={() => setActiveSubjectSlug(subject.slug)}
                  className={`
                    px-6 py-4 font-medium text-sm md:text-base whitespace-nowrap
                    transition-all duration-200 border-b-2
                    ${
                      activeSubjectSlug === subject.slug
                        ? 'border-primary-600 dark:border-primary-400 text-primary-600 dark:text-primary-400 bg-white dark:bg-gray-800'
                        : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }
                  `}
                >
                  {subject.title}
                </button>
              ))}
            </div>
          </div>

          {/* Topics */}
          <div className="p-6 md:p-8">
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                {activeSubject.title}
              </h2>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {activeSubject.topics.length} topics
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeSubject.topics.map((t) => (
                <Link
                  key={t.slug}
                  to={`/topic/${activeSubject.slug}/${t.slug}`}
                  className="group rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 hover:border-primary-300 dark:hover:border-primary-600 hover:shadow-md transition"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-gray-900 dark:text-gray-100 font-semibold group-hover:text-primary-700 dark:group-hover:text-primary-400">
                        {t.title}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Open topic page
                      </div>
                    </div>
                    <div className="text-primary-600 dark:text-primary-400 group-hover:text-primary-700 dark:group-hover:text-primary-300">
                      →
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Practice Interview Promo */}
        <section className="rounded-2xl border border-primary-200 dark:border-primary-700 bg-gradient-to-r from-primary-500 via-primary-600 to-primary-700 dark:from-primary-600 dark:via-primary-700 dark:to-primary-800 shadow-xl overflow-hidden">
          <div className="px-6 py-8 md:px-10 md:py-10 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1 text-center md:text-left text-white">
              <p className="uppercase tracking-wide text-sm font-semibold text-primary-100 mb-2">
                New feature
              </p>
              <h2 className="text-3xl md:text-4xl font-bold mb-3">
                Practice interviews with your friend
              </h2>
              <p className="text-primary-100 text-base md:text-lg max-w-xl">
                Simulate real interview pressure by pairing up with a friend.
                Share questions, take turns answering, and get honest feedback
                in a focused practice room.
              </p>
            </div>

            <div className="flex flex-col items-center gap-3">
              <a
                href="https://localhost:5174"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white text-primary-700 font-semibold shadow-md hover:shadow-lg hover:bg-primary-50 transition"
              >
                Start practice session
                <span className="ml-2 text-lg">↗</span>
              </a>
              <p className="text-xs text-primary-100 text-center max-w-xs">
                You’ll be redirected to the live practice interview feature.
              </p>
            </div>
          </div>
        </section>
        <section className="rounded-2xl border border-emerald-200 dark:border-emerald-700 bg-gradient-to-r from-emerald-500 via-emerald-600 to-emerald-700 dark:from-emerald-600 dark:via-emerald-700 dark:to-emerald-800 shadow-xl overflow-hidden">
          <div className="px-6 py-8 md:px-10 md:py-10 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1 text-center md:text-left text-white">
              <p className="uppercase tracking-wide text-sm font-semibold text-emerald-100 mb-2">
                DSA Practice
              </p>
              <h2 className="text-3xl md:text-4xl font-bold mb-3">
                Practice Data Structures &amp; Algorithms
              </h2>
              <p className="text-emerald-100 text-base md:text-lg max-w-xl">
                Sharpen your problem-solving skills with curated DSA questions from
                top product-based companies like Google, Meta, Amazon, and more.
                Build the confidence to crack any technical interview.
              </p>
            </div>

            <div className="flex flex-col items-center gap-3">
              <a
                href="http://localhost:3000"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white text-emerald-700 font-semibold shadow-md hover:shadow-lg hover:bg-emerald-50 transition"
              >
                Start practicing
                <span className="ml-2 text-lg">↗</span>
              </a>
              <p className="text-xs text-emerald-100 text-center max-w-xs">
                Covers arrays, trees, graphs, dynamic programming, and more.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

