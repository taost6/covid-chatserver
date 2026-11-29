export type AssessmentGrade = 'full' | 'partial' | 'incidental' | 'missing';
export interface AssessmentMetrics {
  assessment_version?: string | null;
  evaluator_prompt_version?: number | null;
  evaluator_model?: string | null;
  display_message_count?: number | null;
  initial_message_count?: number | null;
  partial_item_count?: number | null;
  incidental_item_count?: number | null;
  missing_item_count?: number | null;
  // 前向き調査の項目を除いた聴取率（旧判定では null）
  backward_score?: number | null;
  backward_item_count?: number | null;
  backward_collected_item_count?: number | null;
  // LLMによる保健師発話の分類件数。新採点が未保存のセッションは null（未判定）
  question_count?: number | null;
  confirmation_count?: number | null;
  explanation_count?: number | null;
  other_act_count?: number | null;
  interview_date?: string | null;
}
export interface AssessmentEvidence {
  grade?: AssessmentGrade | null;
  reason?: string | null;
  question_message_ids?: number[] | null;
  answer_message_ids?: number[] | null;
}
export const gradeLabel = (grade?: string | null, collected = false): string => ({
  full: '○ 意図を持った聴取', partial: '△ 一部のみ聴取', incidental: '△ 情報の出現のみ',
  missing: '× 未聴取',
}[grade ?? ''] ?? (collected ? '旧：聴取済み' : '旧：未聴取'));
