export interface Prayer {
  title: string;
  text: string;
  scripture?: string;
}

export interface PrayerCategory {
  id: string;
  title: string;
  prayers: Prayer[];
}

export const prayerCategories: PrayerCategory[] = [
  {
    id: 'anger-and-bitterness',
    title: 'Anger & Bitterness',
    prayers: [
        { title: 'Prayer for Releasing Control', text: "Jesus, part of my anger comes from feeling like I've lost control. But the truth is — I was never meant to carry it all. Help me to surrender the outcome, the offense, and the expectation to You. I trust You are working even when I can't see it. Amen." },
        { title: "Prayer When I'm Angry", text: "God, I'm angry. I know You see what's going on inside of me. Help me not to explode or shut down — but to bring my anger to You. Teach me to pause, to breathe, to seek Your wisdom. Let me be angry without sin (Ephesians 4:26), and let Your peace rule in me. Amen." },
        { title: "Prayer When I'm Angry at God", text: "God, I don't want to admit it, but I feel angry at You. Things didn't go the way I hoped, and I'm disappointed and confused. But I bring even this to You, trusting You can handle my raw, honest heart. Help me to see You rightly again. Amen." },
        { title: 'Prayer When Someone Has Hurt Me', text: "Father, someone I trusted has hurt me, and it's hard to let go. I bring that pain to You. Help me to forgive as You have forgiven me — not because they deserve it, but because I don't want to carry this anymore. Heal my heart, and help me move forward in peace. Amen." },
        { title: 'Prayer to Let Go of Bitterness', text: "Lord, bitterness has taken root in my heart. I keep replaying the pain, the injustice, the words. But I know that holding on is only hurting me. Help me to release this bitterness and surrender it to You. Cleanse my heart, and renew a right spirit within me (Psalm 51:10). Amen." }
    ]
  },
  {
    id: 'burnout-and-exhaustion',
    title: 'Burnout & Exhaustion',
    prayers: [
        { title: 'Prayer for Rest in a Busy Season', text: "God, I have so much to do and so little capacity. Help me not to live in constant hustle. Teach me to find rest even while life moves quickly. Let me hear Your still, small voice above the noise. Amen." },
        { title: 'Prayer for Sustainable Strength', text: "Jesus, I don't just want survival — I want to live with purpose and peace. Show me how to work from rest, not for rest. Fill me with Your Spirit and teach me how to rely on You moment by moment. Amen." },
        { title: "Prayer for Strength When I'm Weary", text: "Lord, I am exhausted — body, mind, and spirit. I'm running on empty and I need You. You promise that those who wait on You will renew their strength (Isaiah 40:31). Help me slow down, breathe deeply, and rest in Your presence. Fill me again. Amen." },
        { title: 'Prayer When I Feel Spiritually Burned Out', text: "Father, I've been doing so much for You that I've neglected time with You. I feel spiritually dry. Please reignite the fire in my heart. Remind me that I'm loved for who I am, not what I do. Restore my joy. Amen." },
        { title: "Prayer When I've Hit a Wall", text: "Jesus, I've reached my limit. My patience is gone, my energy is drained, and I feel like giving up. Please carry me when I can't take another step. You said Your yoke is easy and Your burden is light (Matthew 11:28–30). Teach me to release what's not mine to carry. Amen." }
    ]
  },
  {
    id: 'depression-and-hopelessness',
    title: 'Depression & Hopelessness',
    prayers: [
        { title: 'Prayer for Hopelessness', text: "Lord, the darkness feels thick, and I can't see a way forward. But You are my light and my salvation (Psalm 27:1). Even when I can't feel hope, I choose to speak it. You are not done with my story. Please meet me here and breathe life back into my soul. Amen." },
        { title: 'Prayer for the Morning After a Hard Night', text: "Father, last night was hard. I struggled with sadness, with isolation, with despair. But today is a new day, and Your mercies are new with it (Lamentations 3:22–23). Help me get out of bed, take one step, and trust You with the next. Amen." },
        { title: 'Prayer When I Feel Numb', text: "God, I don't even know what to feel right now. I just feel... nothing. But I trust that You are near, even when I don't feel it. Draw near to me in this silence. Wake up my soul with Your light. Restore hope to this heavy heart. In Jesus' name, Amen." },
        { title: 'Prayer When I Want to Give Up', text: "God, I feel like I can't keep doing this. I'm tired of pretending, tired of hurting. Please carry me. Help me take just one more step. You promise that when I am weak, You are strong (2 Corinthians 12:9). I need You more than ever. Amen." },
        { title: 'Prayer to Remember My Worth', text: "Lord, depression lies to me and tells me I'm worthless. But Your Word says I am fearfully and wonderfully made (Psalm 139:14), created in Your image (Genesis 1:27). Help me reject the lies and hold onto the truth. Let me feel how deeply I am loved. Amen." }
    ]
  },
  {
    id: 'faith-struggles-and-doubt',
    title: 'Faith Struggles & Doubt',
    prayers: [
        { title: 'Prayer for Faith to Grow', text: "Lord, increase my faith. Even when I don't feel anything, help me choose to believe. I know faith is not a feeling — it's trusting You with my whole heart. Grow something strong in me today. Amen." },
        { title: 'Prayer for Rebuilding Trust in God', text: "Father, I've been hurt, and it's hard to trust You again. Please heal my disappointment. Remind me that Your plans are still good — even if they look different than mine. Teach me to trust again. Amen." },
        { title: 'Prayer for Strength in My Faith', text: "Lord, my faith feels fragile today. I want to believe, but I'm struggling. Please hold me in my weakness. Remind me that even mustard-seed faith can move mountains (Matthew 17:20). Strengthen what remains. Amen." },
        { title: 'Prayer When I Feel Spiritually Dry', text: "Jesus, I feel spiritually empty. I go through the motions, but my heart feels distant. Please refresh my spirit. Draw me back to Your Word and help me experience You again. Let dry bones live. Amen." },
        { title: "Prayer When I'm Doubting God", text: "God, I don't want to pretend. I'm questioning You right now — Your timing, Your goodness, even Your presence. But I bring those doubts honestly to You. Meet me here. Show me who You are, even when I'm unsure. Amen." }
    ]
  },
  {
    id: 'fear-and-uncertainty',
    title: 'Fear & Uncertainty',
    prayers: [
        { title: 'Prayer Before a Scary Event (e.g., surgery, meeting, travel)', text: "Lord, You know the nerves I'm carrying about this situation. I place it in Your hands. Go before me, surround me, and give me courage. I am not alone. You promise to never leave or forsake me (Deuteronomy 31:6). Amen." },
        { title: 'Prayer for Fear of the Future', text: "God, the “what ifs” feel heavy. But I don't want to live in fear of tomorrow. You are already there. Help me to stay grounded in today, trusting that Your grace will meet me in every moment. I will not fear, for You are with me (Isaiah 41:10). Amen." },
        { title: 'Prayer for Trusting God in the Unknown', text: "Lord, I don't know what's ahead — and that terrifies me. But You know the beginning from the end. Help me to trust You when I can't see what's next. You are my Shepherd, and I shall not want (Psalm 23:1). Calm my fears and lead me in Your peace. Amen." },
        { title: 'Prayer When Facing a Hard Decision', text: "Father, I'm at a crossroads, and I don't want to move without You. Speak clearly to my heart. Give me wisdom and peace, not pressure or fear. Help me to trust that You will guide me and make my path straight (Proverbs 3:5–6). Amen." },
        { title: 'Prayer When Fear Grips My Body', text: "Jesus, my body feels the fear even before my mind understands it — the racing heart, the shaky hands, the lump in my throat. Help me to pause and breathe in Your presence. Remind me that perfect love casts out fear (1 John 4:18). Be with me now. Amen." }
    ]
  },
  {
    id: 'forgiveness',
    title: 'Forgiveness (of Self & Others)',
    prayers: [
        { title: 'Prayer for Forgiveness in a Broken Relationship', text: "Father, this relationship is fractured, and I don't know how to fix it. I pray for the courage to seek forgiveness where I've fallen short, and the strength to offer it where I've been wronged. Restore what is broken, Lord. Amen." },
        { title: 'Prayer for Forgiving Someone Who Hurt Me', text: "Lord, I'm carrying a wound that runs deep. I don't want to forgive — but I know You've called me to. Help me to release this hurt into Your hands. I choose forgiveness, even if my feelings don't line up yet. Set me free as I walk in obedience and healing. Amen." },
        { title: "Prayer When I Don't Feel Ready to Forgive", text: "Jesus, I know I need to forgive, but I'm not ready yet. Please meet me in this in-between place. Soften my heart. Help me process the pain honestly with You. Give me the strength to move forward in grace. Amen." },
        { title: "Prayer to Accept God's Forgiveness", text: "Lord, I confess my sins and my regrets. Thank You that when I confess, You are faithful and just to forgive me and cleanse me (1 John 1:9). I don't feel worthy, but I receive Your forgiveness today. Help me walk in the freedom of being made new. Amen." },
        { title: 'Prayer to Forgive Myself', text: "God, I've been holding shame over my own mistakes. I know You've forgiven me, but I'm struggling to let go. Help me to accept Your grace. Remind me that Your mercies are new every morning (Lamentations 3:22–23). Teach me to walk in freedom, not guilt. Amen." }
    ]
  },
  {
    id: 'grief-and-loss',
    title: 'Grief & Loss',
    prayers: [
      { title: 'Prayer for a Friend Who Is Grieving', text: "Lord, I lift up my friend to You who is grieving right now. Comfort them in their sorrow, be near to their pain, and wrap them in Your love. Help me to walk with them gently and patiently. Let Your Spirit speak through me when words fall short. Amen." },
      { title: 'Prayer for Grieving Someone You Loved', text: "Father, I miss them so much. The ache in my heart feels unending. I thank You for the gift of their life and the memories I carry. I pray You will walk with me in the sorrow and give me hope beyond this moment. Help me grieve with faith, trusting that You will turn mourning into joy again (Psalm 30:11). Amen." },
      { title: 'Prayer for Grieving Unexpected Loss', text: "God, I didn't see this coming, and I still can't make sense of it. My heart is stunned, my soul confused. Help me bring even this pain to You. Remind me that You are good, even when life is not. I choose to trust You in the darkness, believing You are still writing my story (Romans 8:28). Amen." },
      { title: 'Prayer for Hope in Grief', text: "Jesus, thank You that even in my sorrow, I do not grieve without hope (1 Thessalonians 4:13). Though my heart is broken, I trust in Your resurrection power. Fill me with the hope that this is not the end — that joy will come again, and You are making all things new (Revelation 21:4–5). Amen." },
      { title: 'Prayer in Deep Grief', text: "Lord, my heart is shattered. The weight of this loss feels unbearable. But You promise to be near to the brokenhearted and to save those crushed in spirit (Psalm 34:18). Please hold me in this pain. I don't need answers — I need Your presence. Comfort me, carry me, and remind me I'm not alone. Amen." }
    ]
  },
  {
    id: 'healing',
    title: 'Healing (Emotional / Physical / Spiritual)',
    prayers: [
        { title: 'Prayer for Emotional Healing', text: "Jesus, I bring You the broken places in my heart — the parts I try to hide or numb. You see it all, and You love me still. Please heal the wounds I carry from past hurts, disappointments, or trauma. Remind me that You bind up the brokenhearted and restore what has been stolen (Psalm 147:3). Amen." },
        { title: 'Prayer for Healing from Trauma', text: "Jesus, You see the places in me where trauma still echoes. You know the memories, the pain, the fears that linger. I invite You into those spaces. Be gentle with my heart. Rebuild what was broken, and bring peace where panic has lived. You are the God who restores (Joel 2:25). Amen." },
        { title: 'Prayer for Long-Term Healing', text: "Father, I've been waiting a long time for healing. Some days I feel discouraged and forgotten. But I hold onto Your Word: that those who wait on the Lord will renew their strength (Isaiah 40:31). Sustain me as I wait. Show me Your goodness in the meantime. Amen." },
        { title: 'Prayer for Physical Healing', text: "God, You are the Healer of bodies and souls. I ask for healing over this illness, pain, or diagnosis. Whether You bring healing now or over time, help me to trust in Your goodness and lean on Your strength. You are my refuge, and my body is in Your care. Amen." },
        { title: 'Prayer for Spiritual Healing', text: "Lord, I feel dry and distant. I confess areas of sin, shame, or resentment that I've held onto. Please cleanse me, renew me, and restore joy to my salvation (Psalm 51:10–12). Heal my soul, and bring me back to the center of Your love. Amen." }
    ]
  },
  {
    id: 'identity-and-self-worth',
    title: 'Identity & Self-Worth',
    prayers: [
        { title: 'Prayer for Insecurity', text: "God, insecurity whispers that I'm not valuable. But You created me on purpose, for a purpose. I am fearfully and wonderfully made (Psalm 139:14). Silence the lies, and root me in Your truth. Amen." },
        { title: 'Prayer for Self-Acceptance', text: "Lord, I've been hard on myself. Teach me to be gentle with the person You made me to be. Help me accept the parts I don't love, knowing You are still working in me. Let Your grace shape my self-image. Amen." },
        { title: 'Prayer for Strengthening My Identity in Christ', text: "Father, my identity has been wrapped up in so many things — my performance, my appearance, others' approval. But I want to be rooted in who You say I am: chosen, holy, and dearly loved (Colossians 3:12). Anchor me in truth. Amen." },
        { title: 'Prayer to See Myself as God Sees Me', text: "Lord, I struggle with how I see myself. Sometimes I feel not good enough, not lovable, not enough. But You say I'm Your beloved child (1 John 3:1). Help me see myself through Your eyes. Let Your truth be louder than my inner critic. Amen." },
        { title: 'Prayer When I Feel Unworthy', text: "Jesus, shame tells me I'm not worthy of love or belonging. But You died to make me whole. Help me receive that love and let it reshape how I see myself. Let me walk in dignity and grace. Amen." }
    ]
  },
  {
    id: 'joy-and-gratitude',
    title: 'Joy & Gratitude',
    prayers: [
        { title: 'Prayer for a Grateful Heart', text: "Lord, thank You for the gifts I often overlook — breath in my lungs, beauty around me, Your constant presence. Open my eyes to see Your goodness in the ordinary. Let gratitude overflow from my heart and shape my perspective. Amen." },
        { title: 'Prayer for Thankfulness in Hard Seasons', text: "God, even in this difficult time, I want to say thank You. I may not understand everything, but I trust You're still good. Help me to give thanks in all circumstances (1 Thessalonians 5:18), knowing You're at work behind the scenes. Amen." },
        { title: 'Prayer to Cultivate Daily Joy', text: "Lord, help me to choose joy today — not by ignoring what's hard, but by focusing on what's true and good and lovely (Philippians 4:8). Let joy be my strength, even in the little things. Amen." },
        { title: 'Prayer to Rediscover Joy', text: "Jesus, I've been going through the motions, and joy feels far away. Please awaken joy within me — not circumstantial happiness, but deep, abiding joy rooted in You. Restore to me the joy of my salvation (Psalm 51:12). Amen." },
        { title: 'Prayer When I Feel Blessed', text: "Father, thank You for the goodness I'm experiencing right now. Every good gift comes from You (James 1:17). Help me to receive it with humility and celebrate it with joy. Keep my heart anchored in You, not just the blessings. Amen." }
    ]
  },
  {
    id: 'loneliness-and-isolation',
    title: 'Loneliness & Isolation',
    prayers: [
        { title: 'Prayer for a Heart Open to Friendship', text: "Jesus, sometimes loneliness makes me shut down or self-protect. But I want to be open to others. Heal any wounds that are keeping me isolated. Help me risk connection again. Amen." },
        { title: 'Prayer for Connection', text: "God, I long for connection — for someone to talk to, to share life with. Please send the right people into my life. Open my heart to community, and help me take the first step toward others. Amen." },
        { title: 'Prayer in a Season of Social Isolation', text: "Father, I'm in a season where I feel disconnected from others. It's hard to be alone this much. Help me to stay rooted in You, even in this dry place. Show me how to find joy and purpose, even in solitude. Amen." },
        { title: 'Prayer When I Feel Alone', text: "Jesus, I feel so alone right now. No one sees the pain I'm carrying, but You do. You promise never to leave or forsake me (Deuteronomy 31:6). Remind me of Your nearness. Let me feel Your presence. Wrap me in Your love. Amen." },
        { title: 'Prayer When I Feel Forgotten', text: "Lord, it feels like I've been overlooked or left behind. But You are the God who sees me (Genesis 16:13). Remind me that I am not forgotten. You hold every moment of my life in Your hands. Thank You for always being with me. Amen." }
    ]
  },
  {
    id: 'marriage-and-relationships',
    title: 'Marriage & Relationships',
    prayers: [
        { title: 'Prayer for My Marriage', text: "God, I lift my marriage to You. Help us love each other selflessly and communicate with grace. Heal what's broken, strengthen our connection, and draw us closer to You and to each other. Let our relationship reflect Your love. Amen." },
        { title: 'Prayer for Patience in Relationships', text: "God, relationships take work, and sometimes I want to give up. But love is patient and kind (1 Corinthians 13). Help me to grow in those things. Teach me to love like You — with gentleness and grace. Amen." },
        { title: 'Prayer for Wisdom in Dating or Pursuing a Relationship', text: "Lord, You know my desire for love and companionship. Help me seek You first. If this relationship is from You, give clarity and peace. If it's not, give courage to let it go. Lead me with wisdom and guard my heart. Amen." },
        { title: 'Prayer When I Feel Lonely in My Marriage', text: "Jesus, I feel alone even though I'm not alone. Please meet me in this loneliness. Show me how to love even when it's hard. Bring closeness, understanding, and compassion between us again. Amen." },
        { title: 'Prayer When My Relationship Feels Strained', text: "Lord, this relationship feels tense and disconnected. Help me to listen, to speak kindly, and to seek reconciliation. Give us both humility and patience. Let love cover what words cannot fix. Amen." }
    ]
  },
  {
    id: 'parenting',
    title: 'Parenting',
    prayers: [
        { title: 'Prayer for a Child Who Is Struggling', text: "Jesus, I lift up my child to You. You know what they're facing — whether it's fear, rebellion, anxiety, or pain. Please be their peace and protector. Give me wisdom to support them, and trust to surrender them to You. Amen." },
        { title: 'Prayer for a Teenager', text: "Lord, parenting a teen is not easy. Help me be steady, loving, and full of grace — even when we disagree. Show me how to connect with their heart and guide them with truth. Thank You for trusting me with their life. Amen." },
        { title: 'Prayer for Parents Raising Kids Alone', text: "God, parenting alone is overwhelming some days. I carry so much, and I need You more than ever. Be my strength, my partner, and my provider. Surround me with support, and remind me that You are with me and my children. Amen." },
        { title: 'Prayer for Patience as a Parent', text: "Lord, parenting stretches every part of me — and today I feel worn thin. Give me Your patience, Your gentleness, and Your grace. Help me see my child as You do. Speak through me, and fill my home with peace. Amen." },
        { title: "Prayer When I Feel Like I'm Failing as a Parent", text: "God, I don't feel like I'm doing enough. I mess up, I lose my temper, I miss moments. But You remind me that Your grace is sufficient. Thank You that I don't parent alone. Please cover my weaknesses with Your love. Amen." }
    ]
  },
  {
    id: 'peace-and-anxiety',
    title: 'Peace & Anxiety',
    prayers: [
      { title: 'Breath Prayer for Peace', text: "Inhale: You are with me.\nExhale: I am not afraid.", scripture: "Repeat with Isaiah 41:10: “Fear not, for I am with you... I will strengthen you, I will help you.”" },
      { title: 'Prayer for Anxiety in Uncertainty', text: "Lord, You know the thoughts that race through my mind. I confess that I feel overwhelmed and afraid of what's ahead. But You are my refuge and strength, a very present help in trouble (Psalm 46:1). Calm my anxious heart, silence the noise, and help me rest in Your promises. I surrender this moment to You. Fill me with peace that surpasses understanding (Philippians 4:7). In Jesus' name, Amen." },
      { title: 'Prayer for Daily Peace', text: "Father, before I begin today, I pause to invite Your peace into every part of me — my mind, my heart, my body, my schedule. Let Your peace rule in my heart (Colossians 3:15), and help me bring peace to others as well. May I walk through today not hurried or fearful, but steady and still, anchored in Your presence. Amen." },
      { title: 'Prayer for Rest at Night', text: "God, I'm exhausted — not just in my body, but in my soul. The worries I carry weigh me down and keep me awake. Tonight, I lay them at Your feet. You never sleep, so I don't have to stay awake in fear (Psalm 121:3–4). Cover me with Your peace, quiet my heart, and let me sleep in safety (Psalm 4:8). Thank You that I can trust You with tomorrow. Amen." },
      { title: 'Prayer When Feeling Panicked', text: "Jesus, my heart is racing and I feel out of control. Please ground me in Your presence right now. Remind me that You are the anchor in the storm (Hebrews 6:19). I choose to slow down, breathe deeply, and trust You are here with me. Speak peace over my panic and replace fear with Your perfect love (1 John 4:18). Amen." }
    ]
  },
  {
    id: 'protection',
    title: 'Protection (for Self or Loved Ones)',
    prayers: [
        { title: 'Prayer Against Spiritual Attack', text: "Lord, if I'm under spiritual attack, help me put on the full armor of God (Ephesians 6). I stand in Your truth, righteousness, and peace. I take up the shield of faith and the sword of the Spirit. You are my defender. Amen." },
        { title: 'Prayer for a Child or Loved One', text: "Father, I place [Name] into Your hands. You love them even more than I do. Protect them from harm, lead them in truth, and hold them close to You. Give me peace as I entrust them to You. Amen." },
        { title: 'Prayer for Protection Over My Family', text: "Lord, please protect my family — physically, emotionally, and spiritually. Guard our home, surround us with angels, and let Your peace fill every room. Thank You that You are our refuge. Amen." },
        { title: 'Prayer for Protection Over Myself', text: "God, I ask for Your protection today — over my heart, my mind, my body, and my spirit. Cover me under the shadow of Your wings (Psalm 91:4). Let no weapon formed against me prosper. Amen." },
        { title: 'Prayer for Safety During Travel or Transition', text: "Jesus, as I go into new places or uncertain situations, be my shield. Go before me, walk beside me, and cover me from behind. Keep me safe in every step. I trust You with the journey. Amen." }
    ]
  },
  {
    id: 'purpose-and-calling',
    title: 'Purpose & Calling',
    prayers: [
        { title: 'Prayer for Boldness to Step into My Calling', text: "Jesus, I feel the nudge to step into something new, but fear holds me back. Please give me courage. Help me not to bury what You've entrusted to me (Matthew 25). I surrender the outcome to You and ask for bold obedience. Amen." },
        { title: 'Prayer for Clarity in My Calling', text: "Lord, I feel uncertain about what You've created me to do. I want to live with purpose, but I don't always see the path clearly. Help me trust that You are ordering my steps (Proverbs 16:9). Show me where to serve, how to grow, and what brings You glory. Amen." },
        { title: 'Prayer for Patience While My Purpose Unfolds', text: "Lord, I want to know what's next, but You're teaching me to wait. Help me trust that You're developing me in the hidden seasons. Let me be faithful in the small things as I prepare for the bigger ones. Amen." },
        { title: 'Prayer to Use My Gifts Well', text: "God, thank You for the gifts You've placed in me. Help me not to hide them in fear or comparison. Let me use them boldly and humbly for Your kingdom. Show me how to build others up with what You've given me. Amen." },
        { title: 'Prayer When I Feel Aimless', text: "Father, I feel like I'm wandering — unsure if what I do matters. Please remind me that nothing is wasted in Your hands. Even the small, unseen moments have purpose. Anchor my identity in You, not my productivity. Amen." }
    ]
  },
  {
    id: 'rejection-and-insecurity',
    title: 'Rejection & Insecurity',
    prayers: [
      { 
        title: 'Prayer for Confidence in Insecurity', 
        text: "Father, my mind is heavy with doubt and insecurity. I struggle to believe in myself and the gifts You have given me. Help me to see myself through Your eyes, trusting that You have equipped me for the path You’ve set before me (2 Timothy 1:7). Teach me to stand tall in Your strength, not in my own. Amen."
      },
      { 
        title: 'Prayer for Grace Toward Others and Self', 
        text: "Jesus, I struggle with comparison and feeling less than. Teach me to extend grace—to myself and to others. Remind me that You see my heart, know my intentions, and love me unconditionally (Romans 8:38–39). Help me to release the need for human approval and rest fully in Your acceptance. Amen."
      },
      { 
        title: 'Prayer for Healing from Past Hurt', 
        text: "God, the wounds of past rejection linger in my heart. They whisper lies about who I am and what I deserve. Heal me, Lord, and replace my fear with peace, my doubt with faith, and my shame with Your truth (Isaiah 61:3). Help me to trust that You are making all things new in my life. Amen."
      },
      { 
        title: 'Prayer for Hope and Assurance', 
        text: "Lord, in moments of doubt and insecurity, remind me that I am never alone. You are with me, holding me close, and nothing can separate me from Your love (Romans 8:31–32). Fill me with hope that my identity is secure in You, and let me walk boldly, trusting that You are shaping my life for good. Amen."
      },
      { 
        title: 'Prayer in Moments of Rejection', 
        text: "Lord, I feel the sting of rejection deeply. It hurts, and my heart questions my worth. Remind me that I am fearfully and wonderfully made (Psalm 139:14), and that my value is found in You, not in the opinions of others. Wrap me in Your love and let me rest in the truth that I am accepted and cherished by You. Amen."
      }
    ]
  },
  {
    id: 'rest-and-sabbath',
    title: 'Rest & Sabbath',
    prayers: [
        { title: 'Prayer for Creating Rhythms of Rest', text: "Lord, show me how to build rhythms of rest into my life — daily, weekly, and seasonally. Help me honor my limits and trust that resting in You is where I am most fully restored. Amen." },
        { title: 'Prayer for Nighttime Peace', text: "Father, as I prepare for sleep, I hand You every unfinished task. You never sleep, and You hold everything together (Psalm 121). Quiet my heart, settle my mind, and let me rest in Your arms tonight. Amen." },
        { title: 'Prayer for Permission to Rest', text: "Jesus, sometimes I feel guilty for resting — like I haven't earned it. But You rested, and You call me to do the same. Help me embrace rest as holy, not lazy. Let me rest without shame. Amen." },
        { title: 'Prayer for Sabbath Rest', text: "Lord, I lay aside the doing, the striving, the productivity. I want to rest in You today. Teach me how to truly stop and remember that You are God. Let my soul exhale. Let Your presence renew me. Amen." },
        { title: "Prayer When I Can't Seem to Rest", text: "God, even when I try to slow down, my mind keeps racing. Help me release my worries. I don't have to hold everything together. You've got me. Lead me beside still waters (Psalm 23:2). Amen." }
    ]
  },
  {
    id: 'shame-and-guilt',
    title: 'Shame & Guilt',
    prayers: [
        { title: 'Breath Prayer for Forgiveness', text: "Inhale: I am forgiven.\nExhale: I am free.", scripture: "Repeat with Psalm 103:12: “As far as the east is from the west, so far does he remove our transgressions from us.”" },
        { title: 'Prayer for Confessing Guilt', text: "Lord, I confess the guilt I've been holding onto. You already know it all, and yet You invite me to come near. I acknowledge my sin before You, and I thank You for Your promise to forgive and cleanse (1 John 1:9). Wash me clean, Lord. Restore to me the joy of my salvation, and renew a right spirit within me (Psalm 51:10–12). In Your mercy, I find hope. Amen." },
        { title: 'Prayer for Freedom from Shame', text: "Jesus, sometimes I feel unworthy, carrying the weight of past mistakes and failures. But You bore my shame on the cross (Hebrews 12:2). Help me to believe that I am forgiven and deeply loved. There is now no condemnation for those in Christ Jesus (Romans 8:1). Cover me with Your grace, and teach me to walk in freedom, not fear. I am a new creation in You (2 Corinthians 5:17). Amen." },
        { title: 'Prayer for Letting Go of Past Mistakes', text: "God, I keep replaying the past, and it keeps pulling me down. But You are the God who makes all things new (Revelation 21:5). Help me to release the grip of regret and live in the grace of today. I press on, forgetting what lies behind and straining forward to what lies ahead (Philippians 3:13). Thank You that You never give up on me. Amen." },
        { title: 'Prayer When Feeling Unworthy', text: "Father, I feel like I don't deserve Your love, like I have to earn my way back to You. But You say that Your grace is a gift (Ephesians 2:8-9). Remind me that my worth is not in what I've done, but in who I am — Your beloved child. Teach me to receive Your love, even when I feel unworthy. You chose me, redeemed me, and call me Yours (Isaiah 43:1). Amen." }
    ]
  },
  {
    id: 'spiritual-dryness',
    title: 'Spiritual Dryness',
    prayers: [
        { title: 'Prayer for Hope and Spiritual Restoration', text: "Lord, even when I feel dry and distant, I trust that Your love never fails (Lamentations 3:22–23). Restore my soul, renew my joy, and remind me that You are faithful to bring me back into communion with You. Let my heart rise in hope, knowing that You are always present and always working for my good. Amen." },
        { title: 'Prayer for Openness to God’s Presence', text: "Jesus, I feel numb and distant, yet I desire to know You again. Open my heart to receive Your Spirit and awaken my senses to Your presence (Revelation 3:20). Help me release distractions, doubts, and fear, so I may encounter You afresh and drink deeply from Your grace. Amen." },
        { title: 'Prayer for Patience in Spiritual Waiting', text: "God, I am tired of waiting and longing for a spiritual breakthrough. The dryness feels heavy, and I struggle to remain hopeful. Teach me patience, Lord, and help me to wait on You with trust (Psalm 37:7). Remind me that even in the quiet seasons, You are shaping me and drawing me closer to Yourself. Amen." },
        { title: 'Prayer for Renewal of Faith', text: "Father, my faith feels weak and my soul weary. Help me to trust that You are still at work, even when I cannot sense it (Isaiah 40:31). Restore my hope, renew my heart, and guide me back to the living water that satisfies my deepest thirst. Let Your Spirit refresh me and remind me that You are faithful. Amen." },
        { title: 'Prayer in Times of Spiritual Dryness', text: "Lord, I feel distant from You. My prayers seem empty, and my heart longs for Your presence. Yet Your Word reminds me that You are near to those who seek You (Jeremiah 29:13). Please draw close, even when I feel dry and disconnected. Revive my spirit, remind me of Your love, and meet me in this quiet yearning. Amen." }
    ]
  },
  {
    id: 'spiritual-growth',
    title: 'Spiritual Growth',
    prayers: [
        { title: 'Prayer for a Teachable Heart', text: "God, I want to be teachable. Help me receive correction with grace and welcome growth with joy. Make my heart soft and my spirit responsive to You. Amen." },
        { title: 'Prayer for Consistency in Spiritual Habits', text: "God, I start with good intentions but struggle with consistency. Help me to stay rooted in prayer, in Scripture, and in worship. Teach me that spiritual growth doesn't come from perfection, but from showing up. Amen." },
        { title: 'Prayer for Humility in Spiritual Growth', text: "Father, it's easy to want to grow for the wrong reasons — for pride or performance. Remind me that spiritual maturity is about love, obedience, and surrender. Help me walk humbly with You. Amen." },
        { title: 'Prayer to Grow Closer to God', text: "Lord, I want to know You more. Draw me deeper into Your presence. Teach me to delight in Your Word and hear Your voice. Help me create space in my life to grow spiritually. I want to walk closely with You every day. Amen." },
        { title: 'Prayer When I Feel Spiritually Stuck', text: "Jesus, I feel stuck — like I'm not growing, not hearing, not moving forward. But I know You're still working. Help me trust that roots grow deep before fruit is seen. Reignite my hunger for You. Amen." }
    ]
  },
  {
    id: 'temptation',
    title: 'Temptation',
    prayers: [
      { title: 'Prayer for Deliverance from Secret Struggles', text: "God, I struggle in places hidden from others, and shame weighs heavily on me. Deliver me, Lord, from secret sins and give me freedom through Your grace (Psalm 34:17–18). Remind me that Your mercy is greater than my failures and Your love reaches even the darkest corners of my heart. Amen." },
      { title: 'Prayer for Guidance in Tempting Situations', text: "Jesus, help me to recognize the traps and deceit of temptation before I fall. Lead me away from situations that could harm me and guide my thoughts, words, and actions (James 1:5–6). Teach me to walk wisely and to seek Your counsel in every choice. Amen." },
      { title: 'Prayer for Hope and Renewal', text: "Lord, even when I stumble, I trust that You are faithful to forgive and restore (1 John 1:9). Renew my heart, strengthen my spirit, and help me rise again in victory over temptation. Let me walk boldly in Your grace, knowing that You are always with me. Amen." },
      { title: 'Prayer for Strength to Resist', text: "Father, my heart grows weary as temptation presses in from every side. Grant me the courage and self-control to stand firm (Galatians 5:22–23). Help me to fix my eyes on You, to rely on Your Spirit, and to choose righteousness even when it is hard. Amen." },
      { title: 'Prayer in Moments of Temptation', text: "Lord, I feel the pull of temptation and my will is weak. The desire to stray feels strong, and I fear failure. Yet Your Word promises that You will provide a way of escape so I can endure it (1 Corinthians 10:13). Strengthen me, Father, and help me cling to Your truth instead of fleeting desires. Amen." }
    ]
  },
  {
    id: 'trauma-and-triggers',
    title: 'Trauma & Triggers',
    prayers: [
        { title: 'Prayer for Courage to Begin Healing', text: "Jesus, I know healing is possible, but it's hard to face the past. Please walk with me through the process. Give me courage to seek help, to speak truth, and to let You mend what's broken. Amen." },
        { title: 'Prayer for Healing from Trauma', text: "Jesus, You see every wound I carry — the ones I speak and the ones I hide. I invite You into the pain. You are gentle with the brokenhearted. Begin to restore what trauma shattered. Replace fear with safety and pain with peace. Amen." },
        { title: 'Prayer for Safety and Grounding', text: "Father, my nervous system is on high alert. I feel unsafe, even when I am safe. Help me breathe. Help me come back to the present moment, where You are. I am not alone. I am not in danger. I am held. Amen." },
        { title: 'Prayer When I Feel Triggered', text: "Lord, I feel shaken. Something stirred up old wounds, and I don't know how to handle it. Help me ground myself in You. Bring me back to safety, truth, and calm. Hold me steady. Amen." },
        { title: 'Prayer When My Body Remembers Trauma', text: "God, my body is reacting before my mind understands. Trauma has a way of lingering. But I believe in Your healing. Restore my body, mind, and spirit. Teach me to trust again — You, others, and even myself. Amen." }
    ]
  },
  {
    id: 'waiting-and-trusting-god',
    title: 'Waiting & Trusting God',
    prayers: [
        { title: 'Prayer for Faith During Unanswered Prayers', text: "God, I've prayed and hoped, but the answer hasn't come. Strengthen my faith even when I don't see change. Remind me that You're faithful — always. Let my hope be in You, not just in what I want. Amen." },
        { title: 'Prayer for Peace in Delays', text: "Father, I don't understand the delays, but I choose to rest in You. You're never late, even when it feels like You are. Fill me with peace that guards my heart while I wait. Amen." },
        { title: 'Prayer for Trust While Waiting', text: "God, waiting is hard. I want to see the answer now, but You ask me to trust. Help me lean into Your character when I can't see what You're doing. Strengthen my faith in the “not yet.” Amen." },
        { title: 'Prayer to Surrender My Timeline', text: "Jesus, I surrender my timeline, my expectations, my frustration. Your ways are higher and wiser. Help me trust that You are preparing me for something good in Your perfect timing. Amen." },
        { title: 'Prayer When Waiting Feels Endless', text: "Lord, I've been praying and waiting for what feels like forever. I'm tired. Help me not to lose heart. Remind me that delay is not denial, and that You are always working — even in silence. Amen." }
    ]
  },
  {
    id: 'worry-and-control',
    title: 'Worry & Control',
    prayers: [
      { 
        title: 'Prayer for Hope and Strength', 
        text: "Lord, even in my worry, I cling to the hope that You are my refuge and strength (Psalm 46:1). Renew my courage, fill me with patience, and remind me that I am not alone. Help me to face each day with confidence in Your love and care, trusting that You are always in control. Amen."
      },
      { 
        title: 'Prayer for Letting Go of Control', 
        text: "Jesus, I want to trust You fully, but I cling to control out of fear. Teach me to release my grip and place my life in Your hands (Proverbs 3:5–6). Remind me that You are faithful, that Your timing is perfect, and that You guide each step when I submit to Your will. Amen."
      },
      { 
        title: 'Prayer for Peace Amid Uncertainty', 
        text: "God, the uncertainty of life overwhelms me, and fear grips my soul. Pour Your peace over me that surpasses understanding (Philippians 4:6–7). Help me to pause, breathe, and remember that You hold the future in Your hands, and that I am safe in Your care. Amen."
      },
      { 
        title: 'Prayer for Trust in God’s Plan', 
        text: "Father, I struggle to let go of control and surrender my plans to You. Help me to trust that Your ways are higher than mine and that You are working all things together for my good (Romans 8:28). Teach me to rest in Your wisdom, to follow Your guidance, and to release the need to manage everything myself. Amen."
      },
      { 
        title: 'Prayer in Moments of Anxiety', 
        text: "Lord, my mind is restless and my heart is heavy with worry. I feel powerless over circumstances I cannot control. Yet Your Word reminds me to cast all my anxieties on You, because You care for me (1 Peter 5:7). Please calm my thoughts, steady my heart, and help me trust Your loving hand in every situation. Amen."
      }
    ]
  }
];