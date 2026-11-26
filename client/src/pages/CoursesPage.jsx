import { useQuery } from "@tanstack/react-query";
import * as api from "../lib/api";
import { Card, Page, QueryState } from "./PortalUI";

export default function CoursesPage() {
  const courses = useQuery({ queryKey: ["courses"], queryFn: api.getCourses });
  return <Page title="المقررات"><QueryState query={courses}><div className="grid gap-4 md:grid-cols-2">{(courses.data || []).map((course) => <Card key={course.id}><p className="text-sm text-blue-600">{course.code}</p><h2 className="mt-1 font-bold">{course.name}</h2><p className="mt-2 text-slate-500">{course.lecturerName}</p></Card>)}</div></QueryState></Page>;
}
