import 'dotenv/config';
import * as bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { AdminUserSchema } from '../admin-users/schemas/admin-user.schema.js';
import { EventSchema } from '../events/schemas/event.schema.js';
import { NewsSchema } from '../news/schemas/news.schema.js';
import { ProjectSchema } from '../projects/schemas/project.schema.js';
import { ServiceSchema } from '../services/schemas/service.schema.js';
import { SiteContentSchema } from '../site-content/schemas/site-content.schema.js';
import { SITE_CONTENT_DEFAULTS } from '../site-content/site-content.defaults.js';
import { TechArticleSchema } from '../tech-articles/schemas/tech-article.schema.js';
import { EVENTS_SEED, NEWS_SEED, PROJECTS_SEED, SERVICES_SEED, TECH_ARTICLES_SEED } from './seed-data.js';

async function run() {
  const uri = process.env.MONGODB_URI ?? 'mongodb://localhost:27017/blufa';
  await mongoose.connect(uri);
  console.log(`Connecté à ${uri}`);

  const AdminUser = mongoose.model('AdminUser', AdminUserSchema);
  const ServiceItem = mongoose.model('ServiceItem', ServiceSchema);
  const EventItem = mongoose.model('EventItem', EventSchema);
  const Project = mongoose.model('Project', ProjectSchema);
  const NewsItem = mongoose.model('NewsItem', NewsSchema);
  const SiteContent = mongoose.model('SiteContent', SiteContentSchema);
  const TechArticle = mongoose.model('TechArticle', TechArticleSchema);

  const adminEmail = process.env.SEED_ADMIN_EMAIL ?? 'jeccam38@gmail.com';
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  if (!adminPassword) {
    throw new Error('SEED_ADMIN_PASSWORD manquant dans .env');
  }
  const passwordHash = await bcrypt.hash(adminPassword, 10);
  await AdminUser.findOneAndUpdate(
    { email: adminEmail.toLowerCase() },
    { email: adminEmail.toLowerCase(), passwordHash, role: 'admin' },
    { upsert: true },
  );
  console.log(`Compte admin prêt : ${adminEmail}`);

  for (const service of SERVICES_SEED) {
    await ServiceItem.findOneAndUpdate({ title: service.title }, service, { upsert: true });
  }
  console.log(`${SERVICES_SEED.length} services seedés.`);

  for (const event of EVENTS_SEED) {
    await EventItem.findOneAndUpdate(
      { slug: event.slug },
      { ...event, startDate: new Date(`${event.startDate}T12:00:00`) },
      { upsert: true },
    );
  }
  console.log(`${EVENTS_SEED.length} formations/événements seedés.`);

  for (const project of PROJECTS_SEED) {
    await Project.findOneAndUpdate({ slug: project.slug }, project, { upsert: true });
  }
  console.log(`${PROJECTS_SEED.length} projets seedés.`);

  for (const news of NEWS_SEED) {
    await NewsItem.findOneAndUpdate({ slug: news.slug }, news, { upsert: true });
  }
  console.log(`${NEWS_SEED.length} actualités seedées.`);

  for (const article of TECH_ARTICLES_SEED) {
    await TechArticle.findOneAndUpdate({ slug: article.slug }, article, { upsert: true });
  }
  console.log(`${TECH_ARTICLES_SEED.length} articles tech seedés.`);

  const existingSiteContent = await SiteContent.findOne().exec();
  if (existingSiteContent) {
    console.log('Contenu du site déjà présent, non modifié (évite d’écraser des changements admin).');
  } else {
    await SiteContent.create(SITE_CONTENT_DEFAULTS);
    console.log('Contenu du site initialisé.');
  }

  await mongoose.disconnect();
  console.log('Seed terminé.');
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
