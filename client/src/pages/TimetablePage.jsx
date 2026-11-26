import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import * as api from "../lib/api";
import { Button, Card, Page, QueryState } from "./PortalUI";

function getWeek(offset) {
  const firstDay = new Date();
  firstDay.setDate(firstDay.getDate() - firstDay.getDay() + offset * 7);
  const date = (days) => { const value = new Date(firstDay); value.setDate(value.getDate() + days); return value.toISOString().slice(0, 10); };
  return { from: date(0), to: date(6) };
}

const statusLabels = { scheduled: "مجدولة", moved: "تم التعديل", cancelled: "ملغاة" };
const statusClasses = { scheduled: "bg-blue-100 text-blue-700", moved: "bg-amber-100 text-amber-700", cancelled: "bg-red-100 text-red-700" };

export default function TimetablePage() {
  const [weekOffset, setWeekOffset] = useState(0);
  const { from, to } = getWeek(weekOffset);
  const lectures = useQuery({ queryKey: ["lectures", from, to], queryFn: () => api.getTimeTable(from, to) });
  return <Page title="الجدول الدراسي" action={<div className="flex gap-2"><Button className="!bg-slate-600" onClick={() => setWeekOffset(weekOffset - 1)}>السابق</Button><Button onClick={() => setWeekOffset(weekOffset + 1)}>التالي</Button></div>}><p className="text-slate-500">من {from} إلى {to}</p><QueryState query={lectures}><div className="grid gap-4">{(lectures.data || []).map((lecture) => <LectureCard key={lecture.id} lecture={lecture} />)}</div></QueryState></Page>;
}

function LectureCard({ lecture }) {
  const status = lecture.status || "scheduled";
  return <Card><div className="flex items-start justify-between gap-3"><div><p className="text-sm text-blue-600">{lecture.course.code} · {lecture.date}</p><h2 className="mt-1 font-bold">{lecture.topic || "محاضرة"}</h2><p className="mt-1 text-slate-600">{lecture.startTime} - {lecture.endTime} · {lecture.room || "عن بُعد"}</p></div><span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClasses[status] || statusClasses.scheduled}`}>{statusLabels[status] || statusLabels.scheduled}</span></div>{lecture.onlineUrl && status !== "cancelled" && <a className="mt-4 inline-flex rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700" href={lecture.onlineUrl} target="_blank" rel="noreferrer">انضم للمحاضرة</a>}</Card>;
}
