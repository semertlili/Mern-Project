const { GoogleGenerativeAI } = require("@google/generative-ai");
const Project = require("../models/Project");
const Task = require("../models/Task");
const { validationResult } = require("express-validator");

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

// 🔹 Generate Project Description
exports.generateProjectDescription = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  if (!process.env.GEMINI_API_KEY) {
    return res.status(503).json({ msg: "Service IA non disponible" });
  }

  try {
    const { title, context } = req.body;
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `Génère une description professionnelle et détaillée pour un projet de gestion nommé "${title}". 
    ${context ? `Contexte: ${context}` : ""}
    
    La description doit être:
    - Claire et concise (150-200 mots)
    - Professionnelle
    - En français
    - Inclure les objectifs principaux et les bénéfices attendus`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const description = response.text();

    res.json({ description });
  } catch (err) {
    console.error("Erreur Gemini AI:", err);
    res.status(500).json({ msg: "Erreur lors de la génération", error: err.message });
  }
};

// 🔹 Generate Task Suggestions
exports.generateTaskSuggestions = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  if (!process.env.GEMINI_API_KEY) {
    return res.status(503).json({ msg: "Service IA non disponible" });
  }

  try {
    const { projectId } = req.params;
    const project = await Project.findById(projectId);
    
    if (!project) {
      return res.status(404).json({ msg: "Projet introuvable" });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `Basé sur ce projet de gestion:
    Titre: ${project.title}
    Description: ${project.description || "Aucune description"}
    
    Génère une liste de 5-8 tâches suggérées pour ce projet. Pour chaque tâche, fournis:
    - Un titre court et clair
    - Une description brève (1-2 phrases)
    - Une priorité (low, medium, high, urgent)
    
    Format de réponse en JSON:
    {
      "tasks": [
        {
          "title": "...",
          "description": "...",
          "priority": "..."
        }
      ]
    }`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Try to parse JSON from response
    let suggestions;
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        suggestions = JSON.parse(jsonMatch[0]);
      } else {
        // Fallback: parse manually
        suggestions = { tasks: [] };
        const lines = text.split('\n').filter(line => line.trim());
        lines.forEach(line => {
          if (line.includes('title') || line.includes('Titre')) {
            const title = line.split(':')[1]?.trim();
            if (title) suggestions.tasks.push({ title, description: "", priority: "medium" });
          }
        });
      }
    } catch (parseErr) {
      // If parsing fails, return a structured response
      suggestions = {
        tasks: [
          { title: "Analyser les besoins", description: "Identifier les besoins du projet", priority: "high" },
          { title: "Planifier les ressources", description: "Allouer les ressources nécessaires", priority: "medium" },
          { title: "Créer la documentation", description: "Rédiger la documentation du projet", priority: "medium" }
        ]
      };
    }

    res.json(suggestions);
  } catch (err) {
    console.error("Erreur Gemini AI:", err);
    res.status(500).json({ msg: "Erreur lors de la génération", error: err.message });
  }
};

// 🔹 Analyze Project Sentiment
exports.analyzeProjectSentiment = async (req, res) => {
  if (!process.env.GEMINI_API_KEY) {
    return res.status(503).json({ msg: "Service IA non disponible" });
  }

  try {
    const { projectId } = req.params;
    const Comment = require("../models/Comment");
    const project = await Project.findById(projectId).populate("owner", "name");
    const tasks = await Task.find({ project: projectId });
    const comments = await Comment.find({ 
      task: { $in: tasks.map(t => t._id) } 
    });

    if (!project) {
      return res.status(404).json({ msg: "Projet introuvable" });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const projectData = `
    Projet: ${project.title}
    Description: ${project.description || "Aucune"}
    Statut: ${project.status}
    Tâches totales: ${tasks.length}
    Tâches complétées: ${tasks.filter(t => t.status === "done").length}
    Commentaires: ${comments.length}
    `;

    const prompt = `Analyse le sentiment et l'état de ce projet de gestion. Fournis:
    1. Un résumé de l'état du projet (1-2 phrases)
    2. Le niveau de progression (pourcentage estimé)
    3. Les risques potentiels identifiés
    4. Des recommandations pour améliorer le projet
    
    Format de réponse en JSON:
    {
      "summary": "...",
      "progress": 0-100,
      "risks": ["..."],
      "recommendations": ["..."]
    }`;

    const result = await model.generateContent(prompt + "\n\n" + projectData);
    const response = await result.response;
    const text = response.text();

    // Try to parse JSON
    let analysis;
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        analysis = JSON.parse(jsonMatch[0]);
      } else {
        analysis = {
          summary: text.substring(0, 200),
          progress: Math.round((tasks.filter(t => t.status === "done").length / Math.max(tasks.length, 1)) * 100),
          risks: [],
          recommendations: []
        };
      }
    } catch (parseErr) {
      analysis = {
        summary: text.substring(0, 200),
        progress: Math.round((tasks.filter(t => t.status === "done").length / Math.max(tasks.length, 1)) * 100),
        risks: ["Impossible d'analyser automatiquement"],
        recommendations: ["Consulter l'équipe pour plus de détails"]
      };
    }

    res.json(analysis);
  } catch (err) {
    console.error("Erreur Gemini AI:", err);
    res.status(500).json({ msg: "Erreur lors de l'analyse", error: err.message });
  }
};

// 🔹 Get AI Recommendations
exports.getRecommendations = async (req, res) => {
  if (!process.env.GEMINI_API_KEY) {
    return res.status(503).json({ msg: "Service IA non disponible" });
  }

  try {
    const userId = req.user.id;
    const projects = await Project.find({
      $or: [{ owner: userId }, { collaborators: userId }]
    }).limit(5);

    if (projects.length === 0) {
      return res.json({
        recommendations: [
          "Créez votre premier projet pour commencer",
          "Invitez des collaborateurs pour améliorer la productivité",
          "Organisez vos projets par catégories"
        ]
      });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const projectsSummary = projects.map(p => `- ${p.title} (${p.status})`).join('\n');

    const prompt = `Basé sur ces projets de gestion:
    ${projectsSummary}
    
    Génère 3-5 recommandations personnalisées pour améliorer la gestion de ces projets. 
    Sois concis et actionnable.
    
    Format JSON:
    {
      "recommendations": ["...", "..."]
    }`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    let recommendations;
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        recommendations = JSON.parse(jsonMatch[0]);
      } else {
        recommendations = {
          recommendations: [
            "Priorisez les projets en cours",
            "Répartissez équitablement les tâches",
            "Communiquez régulièrement avec votre équipe"
          ]
        };
      }
    } catch (parseErr) {
      recommendations = {
        recommendations: [
          "Priorisez les projets en cours",
          "Répartissez équitablement les tâches",
          "Communiquez régulièrement avec votre équipe"
        ]
      };
    }

    res.json(recommendations);
  } catch (err) {
    console.error("Erreur Gemini AI:", err);
    res.status(500).json({ msg: "Erreur lors de la génération", error: err.message });
  }
};

