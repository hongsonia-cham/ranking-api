export default async function handler(req, res) {
  if (req.method === 'POST') {
    // 점수 등록
    const { name, score } = req.body;
    // (여기서는 예시로만 처리. 실제로는 DB연동 필요)
    return res.status(200).json({ ok: true, message: '등록완료' });
  } else if (req.method === 'GET') {
    // 랭킹 조회 예시
    return res.status(200).json([
      { name: '홍길동', score: 1230 },
      { name: 'james', score: 850 },
    ]);
  } else {
    res.status(405).end(); // Method Not Allowed
  }
}
