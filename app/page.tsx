import {
  SiGithub,
  SiMedium,
  SiBluesky,
} from "@icons-pack/react-simple-icons";
import Link from "next/link";
import type { Metadata } from "next";
import { mediumProfile, selectedArticles } from "./writing";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Calendar, Clock, Compass, FileCode2, GitFork, Layers, Network, Sparkles, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/theme-toggle";

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  topics: string[];
}

interface MediumPost {
  guid: string;
  title: string;
  pubDate: string;
  link: string;
  content: string;
  thumbnail: string;
  categories: string[];
}

interface MediumResponse {
  items: MediumPost[];
}

export const metadata: Metadata = {
  title: "Luis Guerrero | Product & Systems Engineering",
  description:
    "Senior Software Engineer writing about software architecture, developer enablement, and how AI changes engineering.",
};

async function getGitHubProjects(): Promise<GitHubRepo[]> {
  try {
    const res = await fetch(
      "https://api.github.com/users/drac94/repos?sort=updated&per_page=4",
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

async function getMediumPosts(): Promise<MediumPost[]> {
  try {
    const res = await fetch(
      "https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@ludwiguer",
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    const data: MediumResponse = await res.json();
    return data.items
      .filter((post) => !selectedArticles.some((article) => {
        const articleId = article.url.split("-").pop();
        return articleId && post.link.split("?")[0].endsWith(articleId);
      }))
      .slice(0, 3);
  } catch {
    return [];
  }
}

export default async function PersonalWebsite() {
  const [githubProjects, mediumPosts] = await Promise.all([
    getGitHubProjects(),
    getMediumPosts(),
  ]);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <header className="bg-linear-to-r from-blue-500 to-purple-600 text-white shadow">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 relative">
          <div className="absolute top-4 right-4">
            <ThemeToggle />
          </div>
          <h1 className="text-4xl font-bold mb-2">Luis Guerrero</h1>
          <p className="text-xl">Product &amp; Systems Engineer</p>
          <div className="mt-4 flex space-x-4">
            <Link
              href="https://github.com/drac94"
              className="text-white hover:text-gray-200"
            >
              <SiGithub className="h-6 w-6" />
              <span className="sr-only">GitHub</span>
            </Link>
            <Link
              href={mediumProfile}
              className="text-white hover:text-gray-200"
            >
              <SiMedium className="h-6 w-6" />
              <span className="sr-only">Medium</span>
            </Link>
            <Link
              href="https://bsky.app/profile/luisguerrero.me"
              className="text-white hover:text-gray-200"
            >
              <SiBluesky className="h-6 w-6" />
              <span className="sr-only">Bluesky</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">About Me</h2>
            <p className="text-lg leading-relaxed text-slate-800 dark:text-slate-100">
              I’m a <strong>Senior Software Engineer</strong> with
              over 15 years in engineering. My background spans product management,
              frontend architecture, and building platforms for other engineers.
              I like finding the problem behind a feature and leaving teams with
              components, interfaces, or patterns they can use independently.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-slate-800 dark:text-slate-100">
              AI makes it easier to turn an idea into working code. I’m interested
              in what happens next: how we decide which ideas are worth pursuing,
              how we verify the result, and how we keep the software easy to change.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">How I Work</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <SkillCard icon={<Compass className="h-8 w-8" />} skill="Product Thinking" />
              <SkillCard icon={<Network className="h-8 w-8" />} skill="Software Architecture" />
              <SkillCard icon={<Layers className="h-8 w-8" />} skill="Developer Enablement" />
              <SkillCard icon={<Sparkles className="h-8 w-8" />} skill="Engineering with AI" />
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Open Source</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {githubProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  title={project.name}
                  description={
                    project.description || "No description available."
                  }
                  url={project.html_url}
                  stars={project.stargazers_count}
                  forks={project.forks_count}
                  language={project.language || "Not specified"}
                  topics={project.topics || []}
                />
              ))}
            </div>
            <div className="mt-6 text-center">
              <Link
                href="https://github.com/drac94?tab=repositories"
                className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
              >
                Browse repositories on GitHub
              </Link>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Writing</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {selectedArticles.map((article) => (
                <Card key={article.url} className="flex flex-col h-full">
                  <CardHeader>
                    <CardTitle className="hover:underline">
                      <Link href={article.url}>{article.title}</Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grow">
                    <Badge variant="outline">{article.topic}</Badge>
                    <CardDescription className="my-4">
                      {article.description}
                    </CardDescription>
                    <time className="text-sm text-muted-foreground" dateTime={article.date}>
                      {article.dateLabel}
                    </time>
                  </CardContent>
                </Card>
              ))}
              {mediumPosts.map((post) => (
                <BlogPostCard
                  key={post.guid}
                  title={post.title}
                  content={post.content}
                  url={post.link}
                  date={new Date(post.pubDate)}
                  thumbnail={post.thumbnail}
                  categories={post.categories || []}
                />
              ))}
            </div>
            <div className="mt-6 text-center">
              <Link
                href={mediumProfile}
                className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
                target="_blank"
              >
                View more on Medium
              </Link>
            </div>
          </section>
        </div>
      </main>
      <footer className="bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-sm">
                &copy; {new Date().getFullYear()} Luis Guerrero. All rights
                reserved.
              </p>
            </div>
            <div className="flex space-x-4">
              <Link
                href="https://github.com/drac94"
                className="text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100"
              >
                <SiGithub className="h-6 w-6" />
                <span className="sr-only">GitHub</span>
              </Link>
              <Link
                href={mediumProfile}
                className="text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100"
              >
                <SiMedium className="h-6 w-6" />
                <span className="sr-only">Medium</span>
              </Link>
              <Link
                href="https://bsky.app/profile/luisguerrero.me"
                className="text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100"
              >
                <SiBluesky className="h-6 w-6" />
                <span className="sr-only">Bluesky</span>
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SkillCard({ icon, skill }: { icon: React.ReactNode; skill: string }) {
  return (
    <div className="flex items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
      {icon}
      <span className="ml-3 font-medium">{skill}</span>
    </div>
  );
}

function ProjectCard({
  title,
  description,
  url,
  stars,
  forks,
  language,
  topics,
}: {
  title: string;
  description: string;
  url: string;
  stars: number;
  forks: number;
  language: string;
  topics: string[];
}) {
  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <Link href={url} className="hover:underline">
            {title}
          </Link>
          <div className="flex items-center space-x-2 text-sm">
            <span className="flex items-center">
              <Star className="w-4 h-4 mr-1" />
              {stars}
            </span>
            <span className="flex items-center">
              <GitFork className="w-4 h-4 mr-1" />
              {forks}
            </span>
          </div>
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="grow">
        <div className="flex flex-wrap gap-2 mb-4">
          {topics.map((topic) => (
            <Badge key={topic} variant="secondary">
              {topic}
            </Badge>
          ))}
        </div>
        <div className="text-sm text-muted-foreground">
          <span className="flex items-center">
            <FileCode2 className="w-4 h-4 mr-2" />
            {language}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

function BlogPostCard({
  title,
  content,
  url,
  date,
  categories,
}: {
  title: string;
  content: string;
  url: string;
  date: Date;
  thumbnail: string;
  categories: string[];
}) {
  const truncateContent = (content: string, maxLength: number) => {
    const strippedContent = content.replace(/<[^>]+>/g, "");
    if (strippedContent.length <= maxLength) return strippedContent;
    return strippedContent.slice(0, maxLength) + "...";
  };

  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <CardTitle className="line-clamp-2 hover:underline">
          <Link href={url}>{title}</Link>
        </CardTitle>
      </CardHeader>
      <CardContent className="grow">
        <div className="flex flex-wrap gap-2 mb-4">
          {categories.map((category) => (
            <Badge key={category} variant="outline">
              {category}
            </Badge>
          ))}
        </div>
        <CardDescription className="line-clamp-3 mb-4">
          {truncateContent(content, 150)}
        </CardDescription>
        <div className="flex items-center text-sm text-muted-foreground">
          <Calendar className="w-4 h-4 mr-2" />
          <span>{date.toLocaleDateString()}</span>
          <Clock className="w-4 h-4 ml-4 mr-2" />
          <span>{Math.ceil(content.length / 200)} min read</span>
        </div>
      </CardContent>
    </Card>
  );
}
