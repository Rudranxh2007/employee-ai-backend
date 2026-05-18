exports.getRecommendation = async (req, res) => {

  try {

    const employee = req.body;

    let recommendation = "";

    // HIGH PERFORMANCE
    if (employee.performanceScore >= 85) {

      recommendation = `
Promotion Recommendation:
Employee is eligible for promotion.

Training Suggestion:
Leadership and team management training recommended.

Feedback:
Excellent performer with strong technical skills.
      `;

    }

    // MEDIUM PERFORMANCE
    else if (employee.performanceScore >= 60) {

      recommendation = `
Promotion Recommendation:
Employee should continue in current role.

Training Suggestion:
Advanced technical upskilling recommended.

Feedback:
Good performance but improvement possible.
      `;

    }

    // LOW PERFORMANCE
    else {

      recommendation = `
Promotion Recommendation:
Promotion not recommended currently.

Training Suggestion:
Basic technical and communication training required.

Feedback:
Employee needs improvement in performance and consistency.
      `;

    }

    res.json({
      recommendation
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};