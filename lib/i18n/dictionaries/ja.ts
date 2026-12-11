import { Dictionary } from "../types";
import { faqJa, faqLabelsByLocale } from "@/lib/faqData";

export const ja: Dictionary = {
  locale: "ja",
  nav: {
    home: "ホーム",
    work: "実績",
    about: "スタジオについて",
    contact: "お問い合わせ",
    menu: "メニュー",
    closeMenu: "閉じる",
    language: "言語",
  },
  contact: {
    countryCode: "国番号",
    send: "問い合わせを送信",
    sending: "送信中…",
    saved: "お問い合わせを受け付けました。ありがとうございます。",
    error: "受付を確認できませんでした。再試行するか、こちらまでメールでご連絡ください。",
    intro: "プロジェクトを計画中ですか？静止画、映像、リアルタイム体験でその構想を形にするために、まずはプロジェクトについてお聞かせください。",
    name: "お名前",
    email: "メールアドレス",
    phone: "電話番号（任意）",
    message: "プロジェクトについてお聞かせください",
  },
  banner: {
    scroll: "スクロール",
    loadingFrames: "フレームを読み込み中…",
    loadError: "フレームを読み込めませんでした",
  },
  home: {
    brandPrefix: "私たちはLucid",
    brandSuffix: "Dream",
    introParagraph:
      "私たちは、建築を物語へと昇華させるCGIスタジオです。建築家によって設立され、精鋭のアーティストチームで構成される私たちは、最初のレンガが積まれる前であっても、デベロッパーや建築家、デザイナーがそのビジョンを世に届けるためのシネマティックな静止画、映像、リアルタイム体験を創造します。住宅やホスピタリティ施設から大規模なマスタープランに至るまで、私たちが創り出す全てのフレームは、単に見るだけでなく、心で感じるために生み出されています。",
    founderName: "アルン・バブ",
    founderRole: "創業者 & パートナー・アーキテクト",
    clientsTrusted: "// 業界で信頼される実績",
    clientsHeading: "クライアント",
  },
  about: {
    teamLabel: "私たちのチーム",
    heroTag: "LucidDream スタジオ",
    heroTitleLine1: "私たちは",
    heroTitleLine2: "LucidDream",
    heroDescription:
      "魅力的なストーリー、意味ある空間、そして記憶に残るビジュアル体験を構築する学際的クリエイティブスタジオ。",
    scrollPrompt: "スクロールして体験する ↓",
    sec1Label: "01 / 概要",
    sec1Heading:
      "多様な領域で卓越したクリエイティブを追求する、少数精鋭のプロフェッショナル集団。",
    sec1P1:
      "映像、アニメーション、リアルタイムCG、ブランディング、ウェブデザイン、ゲーム、戦略立案を手掛けるクリエイティブカンパニーです。",
    sec1P2:
      "私たちの活動は建築空間、アート、文化、イベント、プレイスメイキングに広がり、独自の空気感とアイデンティティを持つ体験を生み出します。",
    studioName: "LucidDream スタジオ",
    studioCountry: "インド",
    sec2Label: "02 / 事業内容",
    disciplines: [
      {
        "title": "建築パース（静止画）",
        "description": "建築家の視点で構成され、社内のマットペインティングとポストプロダクションで仕上げられた、フォトリアルな外観および内観画像。"
      },
      {
        "title": "建築ムービー",
        "description": "プレゼン、コンペ、マーケティング向けのシネマティックなウォークスルーやストーリー性のある動画。企画・絵コンテから最終グレーディングまで一貫して制作。"
      },
      {
        "title": "コンセプト＆コンペティションビジュアル",
        "description": "設計が固まる前の段階で、建築家がアイデアを伝えるのをサポートする、スピーディーなムード画像、雰囲気スタディ、イラスト風のビュー。"
      },
      {
        "title": "不動産ローンチキャンペーン",
        "description": "プレローンチから引き渡しまで、プレイスタイルを統一したデベロッパー向けのヒーロー画像、動画、SNS向けコンテンツ。"
      },
      {
        "title": "リアルタイム＆AI活用ビジュアル",
        "description": "迅速な検討や魅力的なプレゼンテーションを実現する、Unreal Engineによるウォークスルー、インタラクティブビュー、AIアシストによるコンセプト動画。"
      }
    ],
    sec3Label: "03 / コラボレーション",
    collabTag: "コラボレーション × LucidDream",
    collabHeading:
      "アイデアを、リアリティある空間と心を動かすビジュアルナラティブへと昇華させます。",
    collabP1:
      "2012年以来、建築家やデザインファームと協働し、心に響くデザインイラストレーション、ビジュアルアイデンティティ、没入型体験を制作してきました。",
    collabP2:
      "戦略とポジショニング、アイデンティティデザイン、プロモーションツール、建築CGパース、アニメーション、映像制作まで幅広く対応しています。",
    ctaEyebrow: "対話を始める",
    ctaHeading1: "アイデアをお持ちですか？",
    ctaHeading2: "それを現実にしましょう。",
    ctaButton: "お問い合わせ",
  },
  footer: {
    copyright: "無断転載を禁じます",
    allRightsReserved: "- Luciddream",
    privacyPolicy: "プライバシーポリシー",
    cookiePolicy: "クッキーポリシー",
  },
  faq: {
    label: faqLabelsByLocale.ja,
    items: faqJa,
  },
};
