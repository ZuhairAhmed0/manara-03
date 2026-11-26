import { useState } from "react";
import { useOutletContext } from "react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as api from "../lib/api";
import { Button, Card, Page, QueryState } from "./PortalUI";
import { formatDate } from "../utils/date";

export default function AnnouncementsPage() {
  const { user } = useOutletContext();
  const client = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const general = useQuery({ queryKey: ["general-announcements"], queryFn: api.getGeneralAnnouncements });
  const personal = useQuery({ queryKey: ["announcements"], queryFn: api.getAnnouncements });
  const refresh = () => { setShowForm(false); client.invalidateQueries({ queryKey: ["general-announcements"] }); client.invalidateQueries({ queryKey: ["announcements"] }); };
  return <Page title="الإعلانات" action={user.role !== "student" && <Button onClick={() => setShowForm(!showForm)}>إضافة إعلان</Button>}>{showForm && <AnnouncementForm user={user} onSaved={refresh} />}<QueryState query={general}><QueryState query={personal}><div className="grid gap-4">{[...(general.data || []), ...(personal.data || [])].map((announcement) => <Card key={announcement.id}><h2 className="font-bold">{announcement.title}</h2><p className="mt-2 whitespace-pre-wrap text-slate-600">{announcement.body}</p><p className="mt-3 text-xs text-slate-400">{announcement.authorName} · {formatDate(announcement.createdAt)}</p></Card>)}</div></QueryState></QueryState></Page>;
}

function AnnouncementForm({ user, onSaved }) {
  const courses = useQuery({ queryKey: ["courses"], queryFn: api.getCourses });
  const [form, setForm] = useState({ title: "", body: "", courseId: "", audience: "course" });
  const save = useMutation({ mutationFn: api.createAnnouncement, onSuccess: onSaved });
  function submit(event) { event.preventDefault(); const body = { title: form.title, body: form.body, audience: form.audience }; if (form.audience === "course") body.courseId = Number(form.courseId); save.mutate(body); }
  return <form onSubmit={submit} className="grid gap-3 rounded-xl border bg-white p-5"><input required placeholder="العنوان" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} /><textarea required placeholder="نص الإعلان" value={form.body} onChange={(event) => setForm({ ...form, body: event.target.value })} />{user.role === "admin" && <select value={form.audience} onChange={(event) => setForm({ ...form, audience: event.target.value })}><option value="course">للمقرر</option><option value="general">للجميع</option></select>}{form.audience === "course" && <select required value={form.courseId} onChange={(event) => setForm({ ...form, courseId: event.target.value })}><option value="">اختر المقرر</option>{(courses.data || []).map((course) => <option key={course.id} value={course.id}>{course.code} - {course.name}</option>)}</select>}{save.isError && <p className="text-red-600">{save.error.message}</p>}<Button disabled={save.isPending}>نشر</Button></form>;
}
