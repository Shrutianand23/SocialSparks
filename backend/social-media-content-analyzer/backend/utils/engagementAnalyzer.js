const analyzeEngagement = (text) => {
  // Basic metrics
  const words = text.split(/\s+/).filter(word => word.length > 0);
  const wordCount = words.length;
  const charCount = text.length;
  const sentenceCount = (text.match(/[.!?]+/g) || []).length;
  
  // Advanced metrics
  const hashtagCount = (text.match(/#\w+/g) || []).length;
  const mentionCount = (text.match(/@\w+/g) || []).length;
  const linkCount = (text.match(/https?:\/\/[^\s]+/g) || []).length;
  const emojiCount = (text.match(/[\u{1F300}-\u{1F6FF}\u{2600}-\u{26FF}]/gu) || []).length;
  const questionCount = (text.match(/\?/g) || []).length;
  const exclamationCount = (text.match(/!/g) || []).length;
  
  // Calculate average word length
  const avgWordLength = words.reduce((sum, word) => sum + word.length, 0) / (wordCount || 1);
  
  // Calculate readability score (0-100)
  const wordsPerSentence = wordCount / (sentenceCount || 1);
  const readabilityScore = Math.max(0, Math.min(100, 100 - (wordsPerSentence * 1.5)));
  
  // Engagement score calculation (0-100)
  let engagementScore = 50; // Base score
  
  const suggestions = [];
  const strengths = [];
  
  // 1. Word count analysis
  if (wordCount < 30) {
    engagementScore -= 15;
    suggestions.push("📝 Your post is too short. Add more content - posts with 50+ words get 60% more engagement");
  } else if (wordCount < 50) {
    engagementScore -= 5;
    suggestions.push("📝 Consider adding a bit more content. Optimal post length is 100-200 words");
  } else if (wordCount >= 100 && wordCount <= 200) {
    engagementScore += 15;
    strengths.push("✅ Perfect post length! 100-200 words is ideal for engagement");
  } else if (wordCount > 300) {
    engagementScore -= 10;
    suggestions.push("📝 Your post is quite long. Consider breaking it into shorter paragraphs or a series");
  } else {
    engagementScore += 5;
  }
  
  // 2. Question analysis
  if (questionCount > 0) {
    engagementScore += 15;
    strengths.push("❓ Great use of questions! This encourages comments and discussions");
    
    if (questionCount > 3) {
      suggestions.push("❓ You have multiple questions. Consider focusing on 1-2 key questions for better engagement");
    }
  } else {
    suggestions.push("❓ Add a question to encourage comments and discussions from your audience");
  }
  
  // 3. Emoji analysis
  if (emojiCount > 0) {
    if (emojiCount <= 3) {
      engagementScore += 15;
      strengths.push("😊 Perfect emoji usage! 1-3 emojis increase engagement by 25%");
    } else if (emojiCount <= 5) {
      engagementScore += 10;
      suggestions.push("😊 Good emoji usage, but consider reducing to 3 emojis for maximum impact");
    } else {
      engagementScore -= 5;
      suggestions.push("😊 Too many emojis! Stick to 1-3 relevant emojis for better professionalism");
    }
  } else {
    suggestions.push("😊 Add relevant emojis to make your post more visually appealing and relatable");
  }
  
  // 4. Hashtag analysis
  if (hashtagCount > 0) {
    if (hashtagCount <= 3) {
      engagementScore += 15;
      strengths.push("🔍 Excellent hashtag strategy! 1-3 hashtags work best for discoverability");
    } else if (hashtagCount <= 5) {
      engagementScore += 5;
      suggestions.push("🔍 Good hashtag use, but consider reducing to 3 most relevant hashtags");
    } else {
      engagementScore -= 10;
      suggestions.push("🔍 Too many hashtags! Stick to 1-3 relevant hashtags to avoid looking spammy");
    }
  } else {
    suggestions.push("🔍 Add 1-3 relevant hashtags to increase post discoverability");
  }
  
  // 5. Call-to-action analysis
  const ctaWords = ['click', 'share', 'comment', 'follow', 'like', 'subscribe', 'visit', 'check', 'learn', 'discover'];
  const hasCTA = ctaWords.some(word => text.toLowerCase().includes(word));
  
  if (hasCTA) {
    engagementScore += 20;
    strengths.push("🎯 Strong call-to-action! Clear direction for your audience");
  } else {
    suggestions.push("🎯 Add a clear call-to-action (e.g., 'Click link in bio', 'Share your thoughts', 'Follow for more')");
  }
  
  // 6. Engagement hook analysis
  const hookWords = ['how', 'why', 'what', 'tips', 'guide', 'secret', 'learn', 'discover', 'revealed'];
  const hasHook = hookWords.some(word => text.toLowerCase().includes(word));
  
  if (hasHook) {
    engagementScore += 10;
    strengths.push("🎣 Strong engagement hook! Your opening captures attention");
  } else {
    suggestions.push("🎣 Start with a strong hook to grab attention (e.g., 'How to...', '5 tips for...', 'The secret to...')");
  }
  
  // 7. Readability analysis
  if (readabilityScore >= 70) {
    engagementScore += 10;
    strengths.push("📚 Excellent readability! Your content is easy to understand");
  } else if (readabilityScore >= 50) {
    engagementScore += 5;
  } else {
    engagementScore -= 5;
    suggestions.push("📚 Simplify your language for better readability. Use shorter sentences and simpler words");
  }
  
  // 8. Engagement triggers
  if (exclamationCount > 0) {
    engagementScore += 5;
    strengths.push("⚡ Good use of excitement! Exclamation marks add energy");
    
    if (exclamationCount > 3) {
      suggestions.push("⚡ You have multiple exclamations. Use them sparingly for maximum impact");
    }
  }
  
  // 9. Mentions analysis
  if (mentionCount > 0) {
    engagementScore += 10;
    strengths.push("👥 Great! Mentioning others increases engagement and network reach");
  }
  
  // 10. Links analysis
  if (linkCount === 1) {
    engagementScore += 10;
    strengths.push("🔗 Perfect! One link is ideal for driving traffic without overwhelming");
  } else if (linkCount > 1) {
    engagementScore -= 5;
    suggestions.push("🔗 Too many links! Stick to one main link to avoid distraction");
  }
  
  // Ensure score is between 0-100
  engagementScore = Math.max(0, Math.min(100, Math.round(engagementScore)));
  
  // Build comprehensive analysis report
  let analysis = `📊 ENGAGEMENT SCORE: ${engagementScore}/100\n\n`;
  
  // Add score interpretation
  if (engagementScore >= 80) {
    analysis += `🌟 EXCELLENT! Your post has high engagement potential.\n\n`;
  } else if (engagementScore >= 60) {
    analysis += `👍 GOOD! Your post has solid engagement potential with room for improvement.\n\n`;
  } else if (engagementScore >= 40) {
    analysis += `📈 FAIR! Your post needs some optimization for better engagement.\n\n`;
  } else {
    analysis += `⚠️ NEEDS WORK! Your post requires significant optimization.\n\n`;
  }
  
  // Content statistics
  analysis += `📊 CONTENT STATISTICS:\n`;
  analysis += `• Words: ${wordCount}\n`;
  analysis += `• Characters: ${charCount}\n`;
  analysis += `• Sentences: ${sentenceCount}\n`;
  analysis += `• Readability Score: ${Math.round(readabilityScore)}/100\n`;
  analysis += `• Hashtags: ${hashtagCount}\n`;
  analysis += `• Emojis: ${emojiCount}\n`;
  analysis += `• Questions: ${questionCount}\n`;
  analysis += `• Exclamations: ${exclamationCount}\n\n`;
  
  // Strengths section
  if (strengths.length > 0) {
    analysis += `✅ STRENGTHS:\n`;
    strengths.forEach(strength => {
      analysis += `• ${strength}\n`;
    });
    analysis += `\n`;
  }
  
  // Suggestions section
  if (suggestions.length > 0) {
    analysis += `💡 SUGGESTIONS FOR IMPROVEMENT:\n`;
    suggestions.forEach((suggestion, index) => {
      analysis += `${index + 1}. ${suggestion}\n`;
    });
    analysis += `\n`;
  }
  
  // Platform-specific tips
  analysis += `🎯 PLATFORM-SPECIFIC TIPS:\n`;
  analysis += `• Instagram: Use 3-5 relevant hashtags, post between 9 AM - 11 AM\n`;
  analysis += `• Twitter/X: Keep it under 280 characters, use 1-2 hashtags\n`;
  analysis += `• LinkedIn: Professional tone, 100-200 words, post on weekdays\n`;
  analysis += `• Facebook: 40-80 characters ideal, use images, post after 1 PM\n\n`;
  
  // Best practices
  analysis += `⏰ BEST POSTING TIMES:\n`;
  analysis += `• Monday-Friday: 9 AM - 11 AM\n`;
  analysis += `• Weekends: 10 AM - 12 PM\n`;
  analysis += `• Peak engagement: Tuesday-Thursday, 10 AM\n\n`;
  
  // Quick optimization checklist
  analysis += `✅ QUICK OPTIMIZATION CHECKLIST:\n`;
  analysis += `✓ Add eye-catching visuals\n`;
  analysis += `✓ Respond to comments within 1 hour\n`;
  analysis += `✓ Use storytelling techniques\n`;
  analysis += `✓ Include a clear call-to-action\n`;
  analysis += `✓ Engage with similar content in your niche\n`;
  
  return analysis;
};

module.exports = { analyzeEngagement };