import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, BookOpen, CircleDot, GitBranch, GitFork, RefreshCw, Star } from 'lucide-react'
import { profile } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

interface GitHubRepo {
  id: number
  name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  forks_count: number
  updated_at: string
}

const excludedRepositories = new Set(['muhammadbilawalasif1234-spec', 'Personal-Profile'])
const featuredRepositoryOrder = new Map([
  ['muhammadbilawalasif1234-spec.github.io', 0],
  ['ExpenseTrackerApp', 1],
  ['AI-ChatBotApp', 2],
  ['IVEditor-Showcase', 3],
  ['JavaScript-Learning', 4],
  ['React-Native-Practice', 5],
])
const endpoint = `${profile.github.replace('github.com/', 'api.github.com/users/')}/repos?sort=updated&per_page=100`

function isGitHubRepo(value: unknown): value is GitHubRepo {
  if (typeof value !== 'object' || value === null) return false
  const repo = value as Record<string, unknown>
  return (
    typeof repo.id === 'number' &&
    typeof repo.name === 'string' &&
    typeof repo.html_url === 'string' &&
    (typeof repo.description === 'string' || repo.description === null) &&
    (typeof repo.language === 'string' || repo.language === null) &&
    typeof repo.stargazers_count === 'number' &&
    typeof repo.forks_count === 'number' &&
    typeof repo.updated_at === 'string'
  )
}

export default function LiveGitHubRepos() {
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const loadRepos = async () => {
      setLoading(true)
      setError('')
      try {
        const response = await fetch(endpoint, {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' },
        })
        if (!response.ok) {
          throw new Error(`GitHub returned ${response.status}. Please try again in a moment.`)
        }
        const data: unknown = await response.json()
        if (!Array.isArray(data) || !data.every(isGitHubRepo)) {
          throw new Error('GitHub returned an unexpected repository list.')
        }
        setRepos(
          data
            .filter((repo) => !excludedRepositories.has(repo.name) && featuredRepositoryOrder.has(repo.name))
            .sort((left, right) => (
              (featuredRepositoryOrder.get(left.name) ?? 0) - (featuredRepositoryOrder.get(right.name) ?? 0)
            )),
        )
      } catch (fetchError) {
        if (fetchError instanceof DOMException && fetchError.name === 'AbortError') return
        setError(fetchError instanceof Error ? fetchError.message : 'Unable to load repositories.')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    void loadRepos()
    return () => controller.abort()
  }, [attempt])

  return (
    <section className="github-section section-space" id="github">
      <div className="page-shell">
        <div className="github-section-top">
          <SectionHeading
            label="FROM THE WORKBENCH"
            title="Public projects on GitHub."
            description="Selected public repositories and learning projects, fetched directly from GitHub."
          />
          <a className="github-profile-link" href={profile.github} target="_blank" rel="noreferrer">
            <GitBranch size={16} /> Visit my GitHub <ArrowUpRight size={15} />
          </a>
        </div>
        {loading && (
          <div className="repo-grid" aria-label="Loading GitHub repositories" aria-busy="true">
            {Array.from({ length: 6 }, (_, index) => (
              <div className="repo-card repo-skeleton" key={index}>
                <span className="skeleton-line skeleton-short" /><span className="skeleton-line" />
                <span className="skeleton-line skeleton-mid" /><span className="skeleton-line skeleton-footer" />
              </div>
            ))}
          </div>
        )}
        {!loading && error && (
          <div className="repo-state">
            <CircleDot size={20} /><p>{error}</p>
            <button type="button" className="button button-secondary" onClick={() => setAttempt((value) => value + 1)}>
              <RefreshCw size={15} /> Try again
            </button>
          </div>
        )}
        {!loading && !error && repos.length === 0 && (
          <div className="repo-state"><BookOpen size={20} /><p>No public repositories are available right now.</p></div>
        )}
        {!loading && !error && repos.length > 0 && (
          <div className="repo-grid">
            {repos.map((repo, index) => (
              <motion.a
                className="repo-card"
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                key={repo.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.38, delay: index * 0.05 }}
                whileHover={{ y: -4, transition: { duration: 0.18 } }}
              >
                <div className="repo-card-heading"><BookOpen size={17} /><ArrowUpRight size={15} /></div>
                <h3>{repo.name}</h3>
                <p>{repo.description || 'A public repository by Bilawal Asif.'}</p>
                <div className="repo-meta">
                  <span>{repo.language && <><i className={`language-dot language-${repo.language.toLowerCase().replace(/[^a-z]/g, '')}`} />{repo.language}</>}</span>
                  <span><Star size={13} /> {repo.stargazers_count}</span>
                  <span><GitFork size={13} /> {repo.forks_count}</span>
                </div>
              </motion.a>
            ))}
          </div>
        )}
        <p className="github-footnote">Repository data is fetched live from GitHub and may be subject to API availability.</p>
      </div>
    </section>
  )
}
