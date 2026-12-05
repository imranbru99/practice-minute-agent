"use server";

import { prisma } from "@/lib/prisma";
import { getCurrentUser, requireStaff } from "@/lib/session";
import { writeAudit } from "@/lib/audit";
import { dbError, go, requireEmail, requireText, slugify, text } from "@/lib/form";

export async function sendMessage(formData: FormData) {
  const name = requireText(text(formData.get("name")), "Name", 2, 80);
  const email = requireEmail(text(formData.get("email")));
  const topic = requireText(text(formData.get("topic")), "Topic", 2, 80);
  const body = requireText(text(formData.get("body")), "Message", 10, 2000);
  if (!name.ok) go("/contact", "error", name.error);
  if (!email.ok) go("/contact", "error", email.error);
  if (!topic.ok) go("/contact", "error", topic.error);
  if (!body.ok) go("/contact", "error", body.error);
  const actor = await getCurrentUser();
  await prisma.contactMessage.create({
    data: {
      name: name.value,
      email: email.value,
      topic: topic.value,
      body: body.value,
    },
  });
  await writeAudit({
    userId: actor?.id,
    action: "message.create",
    entityType: "ContactMessage",
    meta: { topic: topic.value },
  });
  go("/contact", "notice", "Message received. The stand keeps it on the desk and does not send email.");
}

export async function updateMessage(formData: FormData) {
  const actor = await requireStaff();
  const id = text(formData.get("id"));
  const back = `/admin/messages/${id}`;
  const existing = await prisma.contactMessage.findUnique({ where: { id } });
  if (!existing) go("/admin/messages", "error", "That message was not found.");
  const status = text(formData.get("status"));
  if (status !== "open" && status !== "closed") go(back, "error", "Status is open or closed.");
  const deskNote = text(formData.get("deskNote")).slice(0, 500);
  await prisma.contactMessage.update({
    where: { id },
    data: { status, deskNote },
  });
  await writeAudit({
    userId: actor.id,
    action: "message.update",
    entityType: "ContactMessage",
    entityId: id,
    meta: { status },
  });
  go(back, "notice", "Message updated.");
}

export async function savePost(formData: FormData) {
  const actor = await requireStaff();
  const id = text(formData.get("id"));
  const back = id ? `/admin/blog/${id}` : "/admin/blog/new";
  const title = requireText(text(formData.get("title")), "Title", 4, 120);
  const excerpt = requireText(text(formData.get("excerpt")), "Excerpt", 12, 240);
  const body = requireText(text(formData.get("body")), "Body", 40, 12000);
  const slugInput = text(formData.get("slug"));
  const published = formData.get("published") === "on";
  if (!title.ok) go(back, "error", title.error);
  if (!excerpt.ok) go(back, "error", excerpt.error);
  if (!body.ok) go(back, "error", body.error);
  const slug = slugify(slugInput || title.value);
  if (!slug) go(back, "error", "The slug needs letters or numbers.");
  try {
    if (id) {
      const existing = await prisma.blogPost.findUnique({ where: { id } });
      if (!existing) go("/admin/blog", "error", "That journal entry was not found.");
      await prisma.blogPost.update({
        where: { id },
        data: {
          title: title.value,
          excerpt: excerpt.value,
          body: body.value,
          slug,
          published,
          publishedAt: published ? existing.publishedAt ?? new Date() : null,
        },
      });
      await writeAudit({
        userId: actor.id,
        action: "blog.update",
        entityType: "BlogPost",
        entityId: id,
        meta: { slug, published },
      });
    } else {
      const post = await prisma.blogPost.create({
        data: {
          title: title.value,
          excerpt: excerpt.value,
          body: body.value,
          slug,
          published,
          publishedAt: published ? new Date() : null,
          authorId: actor.id,
        },
      });
      await writeAudit({
        userId: actor.id,
        action: "blog.create",
        entityType: "BlogPost",
        entityId: post.id,
        meta: { slug, published },
      });
    }
  } catch (error) {
    go(back, "error", dbError(error, "Could not save that journal entry."));
  }
  go("/admin/blog", "notice", "Journal entry saved.");
}

export async function savePlan(formData: FormData) {
  const actor = await requireStaff();
  const id = text(formData.get("id"));
  const name = requireText(text(formData.get("name")), "Name", 2, 60);
  const priceLabel = requireText(text(formData.get("priceLabel")), "Price label", 2, 40);
  const audience = requireText(text(formData.get("audience")), "Audience", 2, 80);
  const detail = requireText(text(formData.get("detail")), "Detail", 10, 400);
  const features = text(formData.get("features")).slice(0, 800);
  const active = formData.get("active") === "on";
  if (!name.ok) go("/admin/plans", "error", name.error);
  if (!priceLabel.ok) go("/admin/plans", "error", priceLabel.error);
  if (!audience.ok) go("/admin/plans", "error", audience.error);
  if (!detail.ok) go("/admin/plans", "error", detail.error);
  if (!id) go("/admin/plans", "error", "That plan was not found.");
  await prisma.plan.update({
    where: { id },
    data: {
      name: name.value,
      priceLabel: priceLabel.value,
      audience: audience.value,
      detail: detail.value,
      features,
      active,
    },
  });
  await writeAudit({
    userId: actor.id,
    action: "plan.update",
    entityType: "Plan",
    entityId: id,
    meta: { active },
  });
  go("/admin/plans", "notice", "Plan saved. Practice Minute still does not take payment.");
}
