/**
 * Markdown processing utilities
 * 
 * Parses Markdown files with frontmatter and converts to HTML
 */

import matter from 'gray-matter';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeHighlight from 'rehype-highlight';
import rehypeStringify from 'rehype-stringify';
import rehypeExternalLinks from 'rehype-external-links';
import { UpdateFrontmatter } from './types';
import { EXCERPT_MAX_LENGTH } from './constants';

/**
 * Parse Markdown file with frontmatter
 */
export async function parseMarkdown(content: string): Promise<{
  frontmatter: UpdateFrontmatter;
  content: string;
  htmlContent: string;
  excerpt: string;
}> {
  // Parse frontmatter
  const { data, content: markdown } = matter(content);

  // Validate required fields
  if (!data.title || !data.date || !data.updateType || !data.displayType) {
    throw new Error('Missing required frontmatter fields: title, date, updateType, displayType');
  }

  // Convert Markdown to HTML
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeHighlight)
    .use(rehypeExternalLinks, { target: '_blank', rel: ['noopener', 'noreferrer'] })
    .use(rehypeStringify)
    .process(markdown);

  const htmlContent = String(file);

  // Generate excerpt (first 150 characters of plain text)
  const plainText = markdown.replace(/[#*`\[\]()]/g, '').trim();
  const excerpt = plainText.slice(0, EXCERPT_MAX_LENGTH) + (plainText.length > EXCERPT_MAX_LENGTH ? '...' : '');

  return {
    frontmatter: data as UpdateFrontmatter,
    content: markdown,
    htmlContent,
    excerpt,
  };
}

/**
 * Validate frontmatter fields
 */
export function validateFrontmatter(data: any): data is UpdateFrontmatter {
  const required = ['title', 'date', 'updateType', 'displayType'];
  return required.every((field) => field in data);
}
