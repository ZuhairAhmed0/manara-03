import { useState } from "react";
import { useOutletContext } from "react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as api from "../lib/api";
import { Button, Card, Page, QueryState } from "./PortalUI";
import { formatDate } from "../utils/date";

export default function AssignmentsPage() {
  const { user } = useOutletContext();
  const assignments = useQuery({ queryKey: ["assignments"], queryFn: api.getAssignments });
  return <Page title="الواجبات"><QueryState query={assignments}><div className="grid gap-4">{(assignments.data || []).map((assignment) => <AssignmentCard key={assignment.id} assignment={assignment} user={user} />)}</div></QueryState></Page>;
}

function AssignmentCard({ assignment, user }) {
  const client = useQueryClient();
  const [file, setFile] = useState(null);
  const upload = useMutation({ mutationFn: () => api.submitAssignment(assignment.id, file), onSuccess: () => client.invalidateQueries({ queryKey: ["assignments"] }) });
  const canSubmit = user.role === "student" && new Date(assignment.dueAt) > new Date();
  return <Card><p className="text-sm text-blue-600">{assignment.course.code}</p><h2 className="mt-1 font-bold">{assignment.title}</h2>{assignment.description && <p className="mt-2 text-slate-600">{assignment.description}</p>}<p className="mt-3 text-sm text-slate-500">آخر موعد: {formatDate(assignment.dueAt)}</p>{user.role === "student" && <p className="mt-1 text-sm">{assignment.mySubmission ? `تم التسليم: ${assignment.mySubmission.file.name}` : "لم يتم التسليم"}</p>}{canSubmit && <form className="mt-4 flex gap-3" onSubmit={(event) => { event.preventDefault(); upload.mutate(); }}><input required type="file" onChange={(event) => setFile(event.target.files[0])} /><Button disabled={upload.isPending}>رفع التسليم</Button></form>}{upload.isError && <p className="mt-2 text-red-600">{upload.error.message}</p>}</Card>;
}
