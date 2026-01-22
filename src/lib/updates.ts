/**
 * Data fetching utilities for updates
 */

import fs from 'fs';
import path from 'path';
import { parseMarkdown } from './markdown';
import {
  UpdateItem,
  UpdateItemSummary,
  Aggregations,
  UpdateType,
  UpdateTypeCount,
  TagCount,
} from './types';

const UPDATES_DIR = path.join(process.cwd(), 'content/updates');

/**
 * Get all update files from content/updates directory
 */
export async function getAllUpdates(): Promise<UpdateItem[]> {
  // Ensure directory exists
  if (!fs.existsSync(UPDATES_DIR)) {
    return [];
  }

  const files = fs.readdirSync(UPDATES_DIR).filter((file) => file.endsWith('.md'));

  const updates = await Promise.all(
    files.map(async (filename) => {
      const filePath = path.join(UPDATES_DIR, filename);
      const fileContent = fs.readFileSync(filePath, 'utf8');

      const { frontmatter, content, htmlContent, excerpt } = await parseMarkdown(fileContent);

      // Generate slug from filename (remove date prefix and .md extension)
      const slug = filename.replace(/^\d{4}-\d{2}-\d{2}-/, '').replace(/\.md$/, '');

      return {
        slug,
        ...frontmatter,
        content,
        htmlContent,
        excerpt,
      };
    })
  );

  // Sort by date descending (newest first)
  return updates.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

/**
 * Get update summaries (without full content)
 */
export async function getAllUpdateSummaries(): Promise<UpdateItemSummary[]> {
  const updates = await getAllUpdates();
  return updates.map(
    ({ slug, title, date, updateType, displayType, url, tags, image, excerpt }) => ({
      slug,
      title,
      date,
      updateType,
      displayType,
      url,
      tags,
      image,
      excerpt,
    })
  );
}

/**
 * Get single update by slug
 */
export async function getUpdateBySlug(slug: string): Promise<UpdateItem | null> {
  const files = fs.readdirSync(UPDATES_DIR).filter((file) => file.endsWith('.md'));

  const matchingFile = files.find((file) => {
    const fileSlug = file.replace(/^\d{4}-\d{2}-\d{2}-/, '').replace(/\.md$/, '');
    return fileSlug === slug;
  });

  if (!matchingFile) {
    return null;
  }

  const filePath = path.join(UPDATES_DIR, matchingFile);
  const fileContent = fs.readFileSync(filePath, 'utf8');

  const { frontmatter, content, htmlContent, excerpt } = await parseMarkdown(fileContent);

  return {
    slug,
    ...frontmatter,
    content,
    htmlContent,
    excerpt,
  };
}

/**
 * Get all unique tags
 */
export async function getAllTags(): Promise<string[]> {
  const updates = await getAllUpdates();
  const tagsSet = new Set<string>();

  updates.forEach((update) => {
    update.tags?.forEach((tag) => tagsSet.add(tag));
  });

  return Array.from(tagsSet).sort();
}

/**
 * Get aggregations for filters
 */
export async function getAggregations(updates?: UpdateItemSummary[]): Promise<Aggregations> {
  const allUpdates = updates || (await getAllUpdateSummaries());

  if (allUpdates.length === 0) {
    return {
      updateTypeCounts: [],
      tagCounts: [],
      oldestDate: new Date().toISOString().split('T')[0],
      newestDate: new Date().toISOString().split('T')[0],
      totalCount: 0,
    };
  }

  // Count by updateType
  const updateTypeMap = new Map<UpdateType, number>();
  allUpdates.forEach((update) => {
    updateTypeMap.set(update.updateType, (updateTypeMap.get(update.updateType) || 0) + 1);
  });

  const updateTypeCounts: UpdateTypeCount[] = Array.from(updateTypeMap.entries()).map(
    ([type, count]) => ({ type, count })
  );

  // Count by tag
  const tagMap = new Map<string, number>();
  allUpdates.forEach((update) => {
    update.tags?.forEach((tag) => {
      tagMap.set(tag, (tagMap.get(tag) || 0) + 1);
    });
  });

  const tagCounts: TagCount[] = Array.from(tagMap.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count); // Sort by count descending

  // Date range
  const dates = allUpdates.map((u) => u.date).sort();
  const oldestDate = dates[0];
  const newestDate = dates[dates.length - 1];

  return {
    updateTypeCounts,
    tagCounts,
    oldestDate,
    newestDate,
    totalCount: allUpdates.length,
  };
}
