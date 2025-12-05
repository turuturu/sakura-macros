// 一番下の行で ↓ を押したときに行末へ移動するマクロ
// ・EOFだけの行がある場合：
//    - 最終行 → ↓ で EOF 行へ
//    - EOF 行 → ↓ で 行末へ（実質その場）
// ・EOFだけの行がない場合：
//    - 最終行 → ↓ で 行末へ

(function () {
    // 現在の行（1開始・レイアウト行）
    var curLine = Editor.ExpandParameter("$y") - 0;

    // 論理行数（改行単位）※EOFだけの行は含まれない
    var totalLines = GetLineCount(0);

    // EOF の行番号（カーソルをファイル末尾に飛ばして調べる）
    Editor.MoveHistSet();       // 現在位置を記録
    Editor.GoFileEnd();         // ファイル末尾へ
    var eofLine = Editor.ExpandParameter("$y") - 0;
    Editor.MoveHistPrev();      // 元の位置へ戻す

    // EOFだけの行があるか？
    var hasEOFLine = (eofLine > totalLines);

    if (hasEOFLine) {
        // EOF 行が存在する場合
        if (curLine < eofLine) {
            // まだ一番下じゃないので普通に1行下へ
            Editor.Down();
        } else {
            // EOF 行で ↓ → 行末へ
            Editor.GoLineEnd(0);
        }
    } else {
        // EOF 行が存在しない場合（ファイル末尾が最終行の中）
        if (curLine >= totalLines) {
            // 最終行で ↓ → 行末へ
            Editor.GoLineEnd(0);
        } else {
            // それ以外は普通に1行下へ
            Editor.Down();
        }
    }
})();
