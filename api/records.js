import { db } from "hatchable";
export const access = "user";
export const methods = ["GET","POST","DELETE"];
const tables = { students:"students", attendance:"attendance", fees:"fees", exams:"exam_results" };
export default async function(req,res){
  const owner=req.user.id;
  const type=String(req.query.type||req.body?.type||"");
  const table=tables[type];
  if(!table) return res.status(400).json({error:"Invalid record type"});
  if(req.method==="GET"){
    let sql;
    if(type==="students") sql="SELECT * FROM students WHERE owner_id=$1 ORDER BY created_at DESC";
    if(type==="attendance") sql="SELECT a.*,s.name,s.roll_no FROM attendance a JOIN students s ON s.id=a.student_id WHERE a.owner_id=$1 ORDER BY attendance_date DESC";
    if(type==="fees") sql="SELECT f.*,s.name,s.roll_no FROM fees f JOIN students s ON s.id=f.student_id WHERE f.owner_id=$1 ORDER BY paid_on DESC";
    if(type==="exams") sql="SELECT e.*,s.name,s.roll_no FROM exam_results e JOIN students s ON s.id=e.student_id WHERE e.owner_id=$1 ORDER BY exam_date DESC";
    const {rows}=await db.query(sql,[owner]); return res.json(rows);
  }
  if(req.method==="POST"){
    const b=req.body||{};
    let q, p;
    if(type==="students"){ if(!b.name) return res.status(400).json({error:"Student name required"}); q="INSERT INTO students(owner_id,name,roll_no,class_name,course,phone,guardian,address,dob) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *"; p=[owner,b.name,b.roll_no||"",b.class_name||"",b.course||"",b.phone||"",b.guardian||"",b.address||"",b.dob||null];}
    if(type==="attendance"){q="INSERT INTO attendance(owner_id,student_id,attendance_date,status) VALUES($1,$2,$3,$4) ON CONFLICT(owner_id,student_id,attendance_date) DO UPDATE SET status=EXCLUDED.status RETURNING *";p=[owner,b.student_id,b.attendance_date,b.status];}
    if(type==="fees"){q="INSERT INTO fees(owner_id,student_id,amount,paid_on,note) SELECT $1,$2,$3,$4,$5 WHERE EXISTS(SELECT 1 FROM students WHERE id=$2 AND owner_id=$1) RETURNING *";p=[owner,b.student_id,b.amount,b.paid_on||null,b.note||""];}
    if(type==="exams"){q="INSERT INTO exam_results(owner_id,student_id,exam_name,subject,marks,total_marks,exam_date) SELECT $1,$2,$3,$4,$5,$6,$7 WHERE EXISTS(SELECT 1 FROM students WHERE id=$2 AND owner_id=$1) RETURNING *";p=[owner,b.student_id,b.exam_name,b.subject,b.marks,b.total_marks,b.exam_date||null];}
    if(!q) return res.status(400).json({error:"Invalid request"});
    const {rows}=await db.query(q,p); if(!rows.length) return res.status(404).json({error:"Student not found"}); return res.json(rows[0]);
  }
  if(req.method==="DELETE"){
    if(!req.body?.id) return res.status(400).json({error:"Record id required"});
    const {rowCount}=await db.query("DELETE FROM "+table+" WHERE id=$1 AND owner_id=$2",[req.body.id,owner]);
    return res.json({deleted:rowCount>0});
  }
}
