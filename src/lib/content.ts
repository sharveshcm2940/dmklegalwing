import { db } from "./db";

export const publishedActivity = () => ({ status: "PUBLISHED" });
export const publishedNews = () => ({ status: "PUBLISHED", publishedAt: { lte: new Date() } });
export const publishedResource = () => ({ status: "PUBLISHED" });
export const publishedAlbum = () => ({ status: "PUBLISHED" });

export async function homeData() {
  const [portraits, activities, news, resources, photos, organisers, leaderCount] = await Promise.all([
    db.portrait.findMany({ where: { active: true }, orderBy: { sortOrder: "asc" } }),
    db.activity.findMany({ where: publishedActivity(), orderBy: { date: "desc" }, take: 4 }),
    db.newsArticle.findMany({ where: publishedNews(), orderBy: [{ featured: "desc" }, { publishedAt: "desc" }], take: 5 }),
    db.resource.findMany({ where: publishedResource(), orderBy: { publishedOn: "desc" }, take: 5 }),
    db.galleryPhoto.findMany({
      where: { published: true, album: publishedAlbum() },
      orderBy: [{ album: { eventDate: "desc" } }, { sortOrder: "asc" }],
      take: 7,
      include: { album: { select: { slug: true, title: true, titleTa: true } } },
    }),
    db.organiser.findMany({ orderBy: { district: "asc" }, select: { district: true, districtTa: true, region: true } }),
    db.leader.count({ where: { active: true } }),
  ]);
  return { portraits, activities, news, resources, photos, organisers, leaderCount };
}
