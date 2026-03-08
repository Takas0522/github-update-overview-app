#!/usr/bin/env dotnet-script

#r "nuget: DocumentFormat.OpenXml, 3.2.0"

using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text.RegularExpressions;
using DocumentFormat.OpenXml;
using DocumentFormat.OpenXml.Packaging;
using D = DocumentFormat.OpenXml.Drawing;
using P = DocumentFormat.OpenXml.Presentation;

// ============================================================
// 定数定義
// ============================================================
const long EMU_PER_CM = 360000;
const long SLIDE_WIDTH = (long)(33.867 * EMU_PER_CM);
const long SLIDE_HEIGHT = (long)(19.05 * EMU_PER_CM);

// カラー定義 (RRGGBB)
const string COLOR_BG = "1E1E1E";
const string COLOR_TEXT = "D4D4D4";
const string COLOR_TITLE = "FFFFFF";
const string COLOR_ACCENT = "0078D4";
const string COLOR_GREEN = "2EA043";
const string COLOR_DIVIDER = "333333";
const string COLOR_IMPACT_HIGH = "FF6B6B";
const string COLOR_IMPACT_MED = "FFD93D";
const string COLOR_IMPACT_LOW = "6BCB77";

// ============================================================
// データモデル
// ============================================================
class UpdateEntry
{
    public string Title { get; set; } = "";
    public string Url { get; set; } = "";
    public string Date { get; set; } = "";
    public string Category { get; set; } = "";
    public string Impact { get; set; } = "";
    public string Source { get; set; } = "";
    public List<string> Summary { get; set; } = new();
    public string DetailSummary { get; set; } = "";
    public string ShortSummary { get; set; } = "";
}

// ============================================================
// マークダウンパーサー
// ============================================================
List<UpdateEntry> ParseUpdateInfo(string filePath)
{
    var entries = new List<UpdateEntry>();
    if (!File.Exists(filePath))
    {
        Console.Error.WriteLine($"ファイルが見つかりません: {filePath}");
        return entries;
    }

    var lines = File.ReadAllLines(filePath);
    UpdateEntry current = null;
    string section = "";

    foreach (var line in lines)
    {
        // エントリヘッダー: ## YYYY-MM-DD - タイトル
        var headerMatch = Regex.Match(line, @"^## (\d{4}-\d{2}-\d{2}) - (.+)$");
        if (headerMatch.Success)
        {
            if (current != null) entries.Add(current);
            current = new UpdateEntry
            {
                Date = headerMatch.Groups[1].Value,
                Title = headerMatch.Groups[2].Value
            };
            section = "";
            continue;
        }

        if (current == null) continue;

        // テーブル行のパース
        var tableMatch = Regex.Match(line, @"^\| (.+?) \| (.+?) \|$");
        if (tableMatch.Success)
        {
            var key = tableMatch.Groups[1].Value.Trim();
            var value = tableMatch.Groups[2].Value.Trim();
            switch (key)
            {
                case "URL": current.Url = value; break;
                case "更新日": current.Date = value; break;
                case "種別": current.Category = value; break;
                case "影響度": current.Impact = value; break;
                case "情報ソース": current.Source = value; break;
            }
            continue;
        }

        // セクションヘッダー
        if (line.StartsWith("### サマリ")) { section = "summary"; continue; }
        if (line.StartsWith("### 要約（詳細）")) { section = "detail"; continue; }
        if (line.StartsWith("### 要約（短縮）")) { section = "short"; continue; }

        // セクション内容
        var bulletMatch = Regex.Match(line, @"^- (.+)$");
        if (section == "summary" && bulletMatch.Success)
        {
            current.Summary.Add(bulletMatch.Groups[1].Value);
            continue;
        }

        var trimmed = line.Trim();
        if (!string.IsNullOrEmpty(trimmed) && !trimmed.StartsWith("#") && !trimmed.StartsWith("---") && !trimmed.StartsWith("|") && !trimmed.StartsWith(">"))
        {
            if (section == "detail") current.DetailSummary = trimmed;
            else if (section == "short") current.ShortSummary = trimmed;
        }
    }

    if (current != null) entries.Add(current);
    return entries;
}

// ============================================================
// OpenXML ヘルパー
// ============================================================

string GetImpactColor(string impact)
{
    return impact switch
    {
        "大" => COLOR_IMPACT_HIGH,
        "中" => COLOR_IMPACT_MED,
        "小" => COLOR_IMPACT_LOW,
        _ => COLOR_IMPACT_MED
    };
}

// テキストボディ作成
D.TextBody CreateTextBody(string text, int fontSize, string color, bool bold = false, bool isCentered = false)
{
    var textBody = new D.TextBody(
        new D.BodyProperties(),
        new D.ListStyle(),
        new D.Paragraph(
            new D.ParagraphProperties(
                new D.DefaultRunProperties()
            )
            {
                Alignment = isCentered ? D.TextAlignmentTypeValues.Center : D.TextAlignmentTypeValues.Left
            },
            new D.Run(
                new D.RunProperties(
                    new D.SolidFill(new D.RgbColorModelHex() { Val = color }),
                    new D.LatinFont() { Typeface = "Segoe UI" },
                    new D.EastAsianFont() { Typeface = "Yu Gothic UI" }
                )
                {
                    FontSize = fontSize * 100,
                    Bold = bold,
                    Language = "ja-JP"
                },
                new D.Text() { Text = text }
            )
        )
    );
    return textBody;
}

// シェイプ追加
void AddShape(SlidePart slidePart, string text, long x, long y, long cx, long cy,
    int fontSize, string textColor, bool bold = false, string bgColor = null, bool isCentered = false)
{
    var tree = slidePart.Slide.CommonSlideData.ShapeTree;

    var shape = new P.Shape();

    // NonVisualShapeProperties
    var nvSpPr = new P.NonVisualShapeProperties(
        new P.NonVisualDrawingProperties() { Id = (uint)(tree.ChildElements.Count + 1), Name = $"Shape{tree.ChildElements.Count + 1}" },
        new P.NonVisualShapeDrawingProperties(),
        new P.ApplicationNonVisualDrawingProperties()
    );
    shape.Append(nvSpPr);

    // ShapeProperties
    var spPr = new P.ShapeProperties(
        new D.Transform2D(
            new D.Offset() { X = x, Y = y },
            new D.Extents() { Cx = cx, Cy = cy }
        ),
        new D.PresetGeometry(new D.AdjustValueList()) { Preset = D.ShapeTypeValues.Rectangle }
    );
    if (bgColor != null)
    {
        spPr.Append(new D.SolidFill(new D.RgbColorModelHex() { Val = bgColor }));
    }
    else
    {
        spPr.Append(new D.NoFill());
    }
    shape.Append(spPr);

    // TextBody
    shape.Append(CreateTextBody(text, fontSize, textColor, bold, isCentered));

    tree.Append(shape);
}

// 背景付きスライド追加
SlidePart AddSlide(PresentationPart presentationPart)
{
    var slidePart = presentationPart.AddNewPart<SlidePart>();
    var slide = new P.Slide(
        new P.CommonSlideData(
            new P.Background(
                new P.BackgroundProperties(
                    new D.SolidFill(new D.RgbColorModelHex() { Val = COLOR_BG }),
                    new D.EffectList()
                )
            ),
            new P.ShapeTree(
                new P.NonVisualGroupShapeProperties(
                    new P.NonVisualDrawingProperties() { Id = 1, Name = "" },
                    new P.NonVisualGroupShapeDrawingProperties(),
                    new P.ApplicationNonVisualDrawingProperties()
                ),
                new P.GroupShapeProperties(
                    new D.TransformGroup()
                )
            )
        )
    );
    slidePart.Slide = slide;

    // スライドIDリストに追加
    var slideIdList = presentationPart.Presentation.SlideIdList;
    uint maxId = slideIdList.ChildElements.Count > 0
        ? slideIdList.Elements<P.SlideId>().Max(s => s.Id.Value)
        : 255;

    slideIdList.Append(new P.SlideId()
    {
        Id = maxId + 1,
        RelationshipId = presentationPart.GetIdOfPart(slidePart)
    });

    return slidePart;
}

// カラーバー追加
void AddColorBar(SlidePart slidePart, string color)
{
    AddShape(slidePart, "", 0, 0, (long)(0.5 * EMU_PER_CM), SLIDE_HEIGHT,
        10, COLOR_TEXT, false, color);
}

// ============================================================
// スライド生成
// ============================================================

void CreateTitleSlide(PresentationPart presentationPart, List<UpdateEntry> entries)
{
    var slidePart = AddSlide(presentationPart);

    var dates = entries.Select(e => e.Date).OrderBy(d => d).ToList();
    var periodText = dates.Count > 0 ? $"{dates.First()} ～ {dates.Last()}" : "N/A";

    AddShape(slidePart, "GitHub 更新情報",
        (long)(3 * EMU_PER_CM), (long)(5 * EMU_PER_CM), (long)(28 * EMU_PER_CM), (long)(3 * EMU_PER_CM),
        36, COLOR_TITLE, true, null, true);

    AddShape(slidePart, $"対象期間: {periodText}",
        (long)(3 * EMU_PER_CM), (long)(8.5 * EMU_PER_CM), (long)(28 * EMU_PER_CM), (long)(2 * EMU_PER_CM),
        18, COLOR_ACCENT, false, null, true);

    AddShape(slidePart, $"生成日: {DateTime.Now:yyyy-MM-dd}",
        (long)(3 * EMU_PER_CM), (long)(11 * EMU_PER_CM), (long)(28 * EMU_PER_CM), (long)(1.5 * EMU_PER_CM),
        14, COLOR_TEXT, false, null, true);
}

void CreateTocSlide(PresentationPart presentationPart, List<UpdateEntry> entries)
{
    var slidePart = AddSlide(presentationPart);

    AddShape(slidePart, "目次",
        (long)(2 * EMU_PER_CM), (long)(1 * EMU_PER_CM), (long)(30 * EMU_PER_CM), (long)(2 * EMU_PER_CM),
        28, COLOR_TITLE, true);

    // 区切り線
    AddShape(slidePart, "",
        (long)(2 * EMU_PER_CM), (long)(3 * EMU_PER_CM), (long)(30 * EMU_PER_CM), (long)(0.05 * EMU_PER_CM),
        10, COLOR_TEXT, false, COLOR_DIVIDER);

    var highImpact = entries.Where(e => e.Impact == "大").ToList();
    var medImpact = entries.Where(e => e.Impact == "中").Count();
    var lowImpact = entries.Where(e => e.Impact == "小").Count();

    long yPos = (long)(3.8 * EMU_PER_CM);

    // 影響度大の項目リスト
    if (highImpact.Count > 0)
    {
        AddShape(slidePart, $"■ 影響度 大 ({highImpact.Count}件)",
            (long)(2.5 * EMU_PER_CM), yPos, (long)(29 * EMU_PER_CM), (long)(1 * EMU_PER_CM),
            16, COLOR_IMPACT_HIGH, true);
        yPos += (long)(1.2 * EMU_PER_CM);

        foreach (var entry in highImpact)
        {
            AddShape(slidePart, $"  • {entry.Date}  {entry.Title}",
                (long)(3 * EMU_PER_CM), yPos, (long)(28 * EMU_PER_CM), (long)(0.8 * EMU_PER_CM),
                12, COLOR_TEXT);
            yPos += (long)(0.9 * EMU_PER_CM);
        }
        yPos += (long)(0.5 * EMU_PER_CM);
    }

    // 影響度中
    AddShape(slidePart, $"■ 影響度 中 ({medImpact}件)",
        (long)(2.5 * EMU_PER_CM), yPos, (long)(29 * EMU_PER_CM), (long)(1 * EMU_PER_CM),
        16, COLOR_IMPACT_MED, true);
    yPos += (long)(1.5 * EMU_PER_CM);

    // 影響度小
    AddShape(slidePart, $"■ 影響度 小 ({lowImpact}件)",
        (long)(2.5 * EMU_PER_CM), yPos, (long)(29 * EMU_PER_CM), (long)(1 * EMU_PER_CM),
        16, COLOR_IMPACT_LOW, true);
}

void CreateHighImpactSlide(PresentationPart presentationPart, UpdateEntry entry)
{
    var slidePart = AddSlide(presentationPart);

    // カラーバー
    AddColorBar(slidePart, COLOR_IMPACT_HIGH);

    // タイトル
    AddShape(slidePart, entry.Title,
        (long)(2 * EMU_PER_CM), (long)(1 * EMU_PER_CM), (long)(30 * EMU_PER_CM), (long)(2.5 * EMU_PER_CM),
        24, COLOR_TITLE, true);

    // メタ情報バー
    var metaText = $"{entry.Date}  |  {entry.Category}  |  {entry.Source}";
    AddShape(slidePart, metaText,
        (long)(2 * EMU_PER_CM), (long)(3.5 * EMU_PER_CM), (long)(30 * EMU_PER_CM), (long)(1 * EMU_PER_CM),
        11, COLOR_ACCENT);

    // URL
    AddShape(slidePart, entry.Url,
        (long)(2 * EMU_PER_CM), (long)(4.5 * EMU_PER_CM), (long)(30 * EMU_PER_CM), (long)(0.8 * EMU_PER_CM),
        10, COLOR_ACCENT);

    // 区切り線
    AddShape(slidePart, "",
        (long)(2 * EMU_PER_CM), (long)(5.5 * EMU_PER_CM), (long)(30 * EMU_PER_CM), (long)(0.05 * EMU_PER_CM),
        10, COLOR_TEXT, false, COLOR_DIVIDER);

    // 要約（詳細）
    AddShape(slidePart, entry.DetailSummary,
        (long)(2.5 * EMU_PER_CM), (long)(6 * EMU_PER_CM), (long)(29 * EMU_PER_CM), (long)(2.5 * EMU_PER_CM),
        14, COLOR_TEXT);

    // サマリ（箇条書き）
    AddShape(slidePart, "サマリ",
        (long)(2.5 * EMU_PER_CM), (long)(9 * EMU_PER_CM), (long)(29 * EMU_PER_CM), (long)(1 * EMU_PER_CM),
        14, COLOR_TITLE, true);

    long summaryY = (long)(10.2 * EMU_PER_CM);
    foreach (var item in entry.Summary)
    {
        AddShape(slidePart, $"• {item}",
            (long)(3 * EMU_PER_CM), summaryY, (long)(28 * EMU_PER_CM), (long)(1.2 * EMU_PER_CM),
            12, COLOR_TEXT);
        summaryY += (long)(1.4 * EMU_PER_CM);
    }
}

void CreateSummarySlides(PresentationPart presentationPart, List<UpdateEntry> entries)
{
    const int ITEMS_PER_SLIDE = 4;
    var chunks = entries.Select((entry, index) => new { entry, index })
        .GroupBy(x => x.index / ITEMS_PER_SLIDE)
        .Select(g => g.Select(x => x.entry).ToList())
        .ToList();

    foreach (var chunk in chunks)
    {
        var slidePart = AddSlide(presentationPart);

        long yPos = (long)(1 * EMU_PER_CM);
        var entryHeight = (long)((17.0 / ITEMS_PER_SLIDE) * EMU_PER_CM);

        foreach (var entry in chunk)
        {
            var impactColor = GetImpactColor(entry.Impact);

            // 影響度カラーバー（小さいバー）
            AddShape(slidePart, "",
                (long)(0.5 * EMU_PER_CM), yPos, (long)(0.3 * EMU_PER_CM), entryHeight - (long)(0.5 * EMU_PER_CM),
                10, COLOR_TEXT, false, impactColor);

            // タイトル
            AddShape(slidePart, entry.Title,
                (long)(1.5 * EMU_PER_CM), yPos, (long)(31 * EMU_PER_CM), (long)(1.2 * EMU_PER_CM),
                14, COLOR_TITLE, true);

            // メタ情報
            var metaText = $"{entry.Date}  |  {entry.Category}  |  {entry.Source}";
            AddShape(slidePart, metaText,
                (long)(1.5 * EMU_PER_CM), yPos + (long)(1.2 * EMU_PER_CM), (long)(31 * EMU_PER_CM), (long)(0.7 * EMU_PER_CM),
                9, COLOR_ACCENT);

            // URL
            AddShape(slidePart, entry.Url,
                (long)(1.5 * EMU_PER_CM), yPos + (long)(1.9 * EMU_PER_CM), (long)(31 * EMU_PER_CM), (long)(0.6 * EMU_PER_CM),
                8, COLOR_ACCENT);

            // 要約（短縮）
            AddShape(slidePart, entry.ShortSummary,
                (long)(1.5 * EMU_PER_CM), yPos + (long)(2.6 * EMU_PER_CM), (long)(31 * EMU_PER_CM), (long)(1 * EMU_PER_CM),
                11, COLOR_TEXT);

            yPos += entryHeight;

            // 区切り線（最後のエントリ以外）
            if (entry != chunk.Last())
            {
                AddShape(slidePart, "",
                    (long)(1.5 * EMU_PER_CM), yPos - (long)(0.3 * EMU_PER_CM), (long)(31 * EMU_PER_CM), (long)(0.03 * EMU_PER_CM),
                    10, COLOR_TEXT, false, COLOR_DIVIDER);
            }
        }
    }
}

// ============================================================
// メイン処理
// ============================================================
var basePath = System.IO.Path.GetDirectoryName(System.IO.Path.GetFullPath("templates/generate-pptx.csx"))
    ?? Directory.GetCurrentDirectory();
basePath = Directory.GetParent(basePath)?.FullName ?? basePath;

var inputFile = System.IO.Path.Combine(basePath, "update-info.md");
var outputDir = System.IO.Path.Combine(basePath, "output");
var outputFile = System.IO.Path.Combine(outputDir, "github-updates.pptx");

Console.WriteLine($"入力: {inputFile}");
Console.WriteLine($"出力: {outputFile}");

// エントリ解析
var entries = ParseUpdateInfo(inputFile);
if (entries.Count == 0)
{
    Console.Error.WriteLine("エントリが見つかりませんでした。update-info.md を確認してください。");
    Environment.Exit(1);
}

Console.WriteLine($"エントリ数: {entries.Count}");

// 出力ディレクトリ作成
Directory.CreateDirectory(outputDir);

// 既存ファイル削除
if (File.Exists(outputFile))
{
    File.Delete(outputFile);
    Console.WriteLine("既存のPPTXファイルを削除しました。");
}

// PPTX生成
using (var doc = PresentationDocument.Create(outputFile, PresentationDocumentType.Presentation))
{
    var presentationPart = doc.AddPresentationPart();
    presentationPart.Presentation = new P.Presentation(
        new P.SlideIdList(),
        new P.SlideSize() { Cx = (int)SLIDE_WIDTH, Cy = (int)SLIDE_HEIGHT, Type = P.SlideSizeValues.Custom },
        new P.NotesSize() { Cx = (int)SLIDE_HEIGHT, Cy = (int)SLIDE_WIDTH }
    );

    // 表紙
    CreateTitleSlide(presentationPart, entries);
    Console.WriteLine("表紙スライド作成完了");

    // 目次
    CreateTocSlide(presentationPart, entries);
    Console.WriteLine("目次スライド作成完了");

    // 影響度大（個別スライド）
    var highImpactEntries = entries.Where(e => e.Impact == "大").ToList();
    foreach (var entry in highImpactEntries)
    {
        CreateHighImpactSlide(presentationPart, entry);
        Console.WriteLine($"影響度大スライド作成: {entry.Title}");
    }

    // 影響度中・小（まとめスライド）
    var otherEntries = entries.Where(e => e.Impact != "大").ToList();
    if (otherEntries.Count > 0)
    {
        CreateSummarySlides(presentationPart, otherEntries);
        Console.WriteLine($"まとめスライド作成完了 ({otherEntries.Count}件)");
    }

    presentationPart.Presentation.Save();
}

// サマリ表示
var highCount = entries.Where(e => e.Impact == "大").Count();
var otherCount = entries.Where(e => e.Impact != "大").Count();
var totalSlides = 2 + highCount + (int)Math.Ceiling(otherCount / 4.0);
Console.WriteLine($"\n== 生成完了 ==");
Console.WriteLine($"総スライド数: {totalSlides}");
Console.WriteLine($"  表紙: 1");
Console.WriteLine($"  目次: 1");
Console.WriteLine($"  影響度大: {highCount}");
Console.WriteLine($"  まとめ: {(int)Math.Ceiling(otherCount / 4.0)}");
Console.WriteLine($"出力: {outputFile}");
