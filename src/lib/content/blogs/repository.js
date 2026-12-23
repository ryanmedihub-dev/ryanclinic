import "server-only";
import { getDb, getMongoConfigStatus } from "../../db/mongodb.js";
import { normalizeSlug } from "./validation.js";

export const BLOGS_COLLECTION = "blogs";

const PUBLIC_BLOG_PROJECTION = {
  _id: 0,
  slug: 1,
  title: 1,
  detailTitle: 1,
  excerpt: 1,
  contentHtml: 1,
  featuredImage: 1,
  author: 1,
  category: 1,
  tags: 1,
  seo: 1,
  status: 1,
  displayDate: 1,
  publishedAt: 1,
  createdAt: 1,
  updatedAt: 1,
};

let testBlogRepoAdapter = null;

export function setBlogRepositoryAdapterForTests(adapter) {
  if (
    process.env.NODE_ENV === "production" &&
    process.env.RYAN_TEST_MODE !== "1"
  ) {
    throw new Error("Test blog repository adapter cannot be set in production.");
  }
  testBlogRepoAdapter = adapter || null;
}

export function isBlogDatabaseConfigured() {
  if (testBlogRepoAdapter) return true;
  const status = getMongoConfigStatus();
  return Boolean(status.configured && status.valid);
}

function createMongoBlogRepository() {
  return {
    async listPublishedBlogs() {
      const db = await getDb();
      return db
        .collection(BLOGS_COLLECTION)
        .find({ status: "published" }, { projection: PUBLIC_BLOG_PROJECTION })
        .sort({ publishedAt: -1, createdAt: -1 })
        .toArray();
    },

    async findPublishedBlogBySlug(rawSlug) {
      const slug = normalizeSlug(rawSlug);
      if (!slug) return null;
      const db = await getDb();
      return db
        .collection(BLOGS_COLLECTION)
        .findOne(
          { slug, status: "published" },
          { projection: PUBLIC_BLOG_PROJECTION }
        );
    },

    async listAllKnownSlugs() {
      const db = await getDb();
      const rows = await db
        .collection(BLOGS_COLLECTION)
        .find({}, { projection: { _id: 0, slug: 1, status: 1 } })
        .toArray();
      return rows;
    },

    async createBlog(doc) {
      const db = await getDb();
      const now = new Date();
      const record = {
        ...doc,
        createdAt: now,
        updatedAt: now,
      };
      await db.collection(BLOGS_COLLECTION).insertOne(record);
      return record;
    },

    async updateBlogBySlug(rawSlug, patch) {
      const slug = normalizeSlug(rawSlug);
      const db = await getDb();
      const { slug: _ignoredSlug, createdAt: _ignoredCreated, ...safePatch } = patch;
      const result = await db.collection(BLOGS_COLLECTION).findOneAndUpdate(
        { slug },
        { $set: { ...safePatch, updatedAt: new Date() } },
        { returnDocument: "after", projection: PUBLIC_BLOG_PROJECTION }
      );
      return result || null;
    },
  };
}

function getActiveRepo() {
  return testBlogRepoAdapter || createMongoBlogRepository();
}

export async function listPublishedBlogs() {
  return getActiveRepo().listPublishedBlogs();
}

export async function findPublishedBlogBySlug(slug) {
  return getActiveRepo().findPublishedBlogBySlug(slug);
}

export async function listAllKnownSlugs() {
  return getActiveRepo().listAllKnownSlugs();
}

export async function createBlog(doc) {
  return getActiveRepo().createBlog(doc);
}

export async function updateBlogBySlug(slug, patch) {
  return getActiveRepo().updateBlogBySlug(slug, patch);
}
