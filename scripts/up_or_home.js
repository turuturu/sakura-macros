(function () {
    // 現在の行（1開始・レイアウト行）
    var curLine = Editor.ExpandParameter("$y") - 0;

    if (curLine <= 1) {
        // 最上行なら行頭へ
        Editor.GoLineTop(0);
    } else {
        // それ以外は普通に1行上へ
        Editor.Up();
    }
})();