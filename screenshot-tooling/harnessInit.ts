// Throwaway harness data for scripted renders: made-up courses, no backend.
const harnessInit: any = {
  "emailConfirmation": {
    "isNeeded": false,
    "sendEmailUrl": ""
  },
  "enterpriseDashboard": null,
  "platformSettings": {
    "supportEmail": "support@example.com",
    "ecommerceBaseUrl": null,
    "courseSearchUrl": "/courses"
  },
  "courses": [
    {
      "course": {
        "bannerImgSrc": "/static/harness-no-image.png",
        "courseName": "Introduction to Data Analysis",
        "courseNumber": "DA101",
        "socialShareUrl": null
      },
      "courseProvider": {
        "name": "OpenedX"
      },
      "courseRun": {
        "courseId": "course-v1:OpenedX+DA101+2026",
        "isStarted": true,
        "isArchived": false,
        "startDate": "2026-09-01T00:00:00Z",
        "endDate": "2027-06-30T00:00:00Z",
        "advertisedStart": null,
        "minPassingGrade": "0.5",
        "homeUrl": "http://apps.local.openedx.io:2000/learning/course/course-v1:OpenedX+DA101+2026/home",
        "marketingUrl": null,
        "progressUrl": "/courses/course-v1:OpenedX+DA101+2026/progress",
        "unenrollUrl": "/change_enrollment",
        "upgradeUrl": null,
        "resumeUrl": "/courses/course-v1:OpenedX+DA101+2026/jump_to/x"
      },
      "enrollment": {
        "accessExpirationDate": null,
        "isAudit": true,
        "hasStarted": true,
        "coursewareAccess": {
          "hasUnmetPrerequisites": false,
          "isTooEarly": false,
          "isStaff": false
        },
        "isVerified": false,
        "canUpgrade": false,
        "isAuditAccessExpired": false,
        "isEmailEnabled": false,
        "hasOptedOutOfEmail": false,
        "lastEnrolled": "2026-10-11T12:00:00Z",
        "isEnrolled": true,
        "mode": "audit"
      },
      "gradeData": {
        "isPassing": false
      },
      "certificate": {
        "availableDate": null,
        "isRestricted": false,
        "isEarned": false,
        "isDownloadable": false,
        "certPreviewUrl": null
      },
      "entitlement": {},
      "programs": {
        "relatedPrograms": []
      },
      "credit": {}
    },
    {
      "course": {
        "bannerImgSrc": "/static/harness-no-image.png",
        "courseName": "Writing for the Web",
        "courseNumber": "WW200",
        "socialShareUrl": null
      },
      "courseProvider": {
        "name": "ExampleU"
      },
      "courseRun": {
        "courseId": "course-v1:ExampleU+WW200+2026",
        "isStarted": true,
        "isArchived": false,
        "startDate": "2026-09-01T00:00:00Z",
        "endDate": "2027-06-30T00:00:00Z",
        "advertisedStart": null,
        "minPassingGrade": "0.5",
        "homeUrl": "http://apps.local.openedx.io:2000/learning/course/course-v1:ExampleU+WW200+2026/home",
        "marketingUrl": null,
        "progressUrl": "/courses/course-v1:ExampleU+WW200+2026/progress",
        "unenrollUrl": "/change_enrollment",
        "upgradeUrl": null,
        "resumeUrl": null
      },
      "enrollment": {
        "accessExpirationDate": null,
        "isAudit": true,
        "hasStarted": false,
        "coursewareAccess": {
          "hasUnmetPrerequisites": false,
          "isTooEarly": false,
          "isStaff": false
        },
        "isVerified": false,
        "canUpgrade": false,
        "isAuditAccessExpired": false,
        "isEmailEnabled": false,
        "hasOptedOutOfEmail": false,
        "lastEnrolled": "2026-10-12T12:00:00Z",
        "isEnrolled": true,
        "mode": "audit"
      },
      "gradeData": {
        "isPassing": false
      },
      "certificate": {
        "availableDate": null,
        "isRestricted": false,
        "isEarned": false,
        "isDownloadable": false,
        "certPreviewUrl": null
      },
      "entitlement": {},
      "programs": {
        "relatedPrograms": []
      },
      "credit": {}
    },
    {
      "course": {
        "bannerImgSrc": "/static/harness-no-image.png",
        "courseName": "Foundations of Project Management",
        "courseNumber": "PM110",
        "socialShareUrl": null
      },
      "courseProvider": {
        "name": "OpenedX"
      },
      "courseRun": {
        "courseId": "course-v1:OpenedX+PM110+2026",
        "isStarted": true,
        "isArchived": false,
        "startDate": "2026-09-01T00:00:00Z",
        "endDate": "2027-06-30T00:00:00Z",
        "advertisedStart": null,
        "minPassingGrade": "0.5",
        "homeUrl": "http://apps.local.openedx.io:2000/learning/course/course-v1:OpenedX+PM110+2026/home",
        "marketingUrl": null,
        "progressUrl": "/courses/course-v1:OpenedX+PM110+2026/progress",
        "unenrollUrl": "/change_enrollment",
        "upgradeUrl": null,
        "resumeUrl": "/courses/course-v1:OpenedX+PM110+2026/jump_to/x"
      },
      "enrollment": {
        "accessExpirationDate": null,
        "isAudit": true,
        "hasStarted": true,
        "coursewareAccess": {
          "hasUnmetPrerequisites": false,
          "isTooEarly": false,
          "isStaff": false
        },
        "isVerified": false,
        "canUpgrade": false,
        "isAuditAccessExpired": false,
        "isEmailEnabled": false,
        "hasOptedOutOfEmail": false,
        "lastEnrolled": "2026-10-13T12:00:00Z",
        "isEnrolled": true,
        "mode": "audit"
      },
      "gradeData": {
        "isPassing": true
      },
      "certificate": {
        "availableDate": null,
        "isRestricted": false,
        "isEarned": false,
        "isDownloadable": false,
        "certPreviewUrl": null
      },
      "entitlement": {},
      "programs": {
        "relatedPrograms": []
      },
      "credit": {}
    },
    {
      "course": {
        "bannerImgSrc": "/static/harness-no-image.png",
        "courseName": "Statistics in Practice",
        "courseNumber": "ST205",
        "socialShareUrl": null
      },
      "courseProvider": {
        "name": "SampleX"
      },
      "courseRun": {
        "courseId": "course-v1:SampleX+ST205+2026",
        "isStarted": true,
        "isArchived": false,
        "startDate": "2026-09-01T00:00:00Z",
        "endDate": "2027-06-30T00:00:00Z",
        "advertisedStart": null,
        "minPassingGrade": "0.5",
        "homeUrl": "http://apps.local.openedx.io:2000/learning/course/course-v1:SampleX+ST205+2026/home",
        "marketingUrl": null,
        "progressUrl": "/courses/course-v1:SampleX+ST205+2026/progress",
        "unenrollUrl": "/change_enrollment",
        "upgradeUrl": null,
        "resumeUrl": null
      },
      "enrollment": {
        "accessExpirationDate": null,
        "isAudit": true,
        "hasStarted": false,
        "coursewareAccess": {
          "hasUnmetPrerequisites": false,
          "isTooEarly": false,
          "isStaff": false
        },
        "isVerified": false,
        "canUpgrade": false,
        "isAuditAccessExpired": false,
        "isEmailEnabled": false,
        "hasOptedOutOfEmail": false,
        "lastEnrolled": "2026-10-14T12:00:00Z",
        "isEnrolled": true,
        "mode": "audit"
      },
      "gradeData": {
        "isPassing": false
      },
      "certificate": {
        "availableDate": null,
        "isRestricted": false,
        "isEarned": false,
        "isDownloadable": false,
        "certPreviewUrl": null
      },
      "entitlement": {},
      "programs": {
        "relatedPrograms": []
      },
      "credit": {}
    },
    {
      "course": {
        "bannerImgSrc": "/static/harness-no-image.png",
        "courseName": "Open edX Demo Course",
        "courseNumber": "DemoX",
        "socialShareUrl": null
      },
      "courseProvider": {
        "name": "OpenedX"
      },
      "courseRun": {
        "courseId": "course-v1:OpenedX+DemoX+2026",
        "isStarted": true,
        "isArchived": false,
        "startDate": "2026-09-01T00:00:00Z",
        "endDate": "2027-06-30T00:00:00Z",
        "advertisedStart": null,
        "minPassingGrade": "0.5",
        "homeUrl": "http://apps.local.openedx.io:2000/learning/course/course-v1:OpenedX+DemoX+2026/home",
        "marketingUrl": null,
        "progressUrl": "/courses/course-v1:OpenedX+DemoX+2026/progress",
        "unenrollUrl": "/change_enrollment",
        "upgradeUrl": null,
        "resumeUrl": "/courses/course-v1:OpenedX+DemoX+2026/jump_to/x"
      },
      "enrollment": {
        "accessExpirationDate": null,
        "isAudit": true,
        "hasStarted": true,
        "coursewareAccess": {
          "hasUnmetPrerequisites": false,
          "isTooEarly": false,
          "isStaff": false
        },
        "isVerified": false,
        "canUpgrade": false,
        "isAuditAccessExpired": false,
        "isEmailEnabled": false,
        "hasOptedOutOfEmail": false,
        "lastEnrolled": "2026-10-15T12:00:00Z",
        "isEnrolled": true,
        "mode": "audit"
      },
      "gradeData": {
        "isPassing": false
      },
      "certificate": {
        "availableDate": null,
        "isRestricted": false,
        "isEarned": false,
        "isDownloadable": false,
        "certPreviewUrl": null
      },
      "entitlement": {},
      "programs": {
        "relatedPrograms": []
      },
      "credit": {}
    },
    {
      "course": {
        "bannerImgSrc": "/static/harness-no-image.png",
        "courseName": "Research Methods",
        "courseNumber": "RM120",
        "socialShareUrl": null
      },
      "courseProvider": {
        "name": "OpenedX"
      },
      "courseRun": {
        "courseId": "course-v1:SampleX+RM120+2026",
        "isStarted": true,
        "isArchived": false,
        "startDate": "2026-09-01T00:00:00Z",
        "endDate": "2027-06-30T00:00:00Z",
        "advertisedStart": null,
        "minPassingGrade": "0.5",
        "homeUrl": "http://apps.local.openedx.io:2000/learning/course/course-v1:SampleX+RM120+2026/home",
        "marketingUrl": null,
        "progressUrl": "/courses/course-v1:SampleX+RM120+2026/progress",
        "unenrollUrl": "/change_enrollment",
        "upgradeUrl": null,
        "resumeUrl": "/courses/course-v1:SampleX+RM120+2026/jump_to/x"
      },
      "enrollment": {
        "accessExpirationDate": null,
        "isAudit": true,
        "hasStarted": true,
        "coursewareAccess": {
          "hasUnmetPrerequisites": false,
          "isTooEarly": false,
          "isStaff": false
        },
        "isVerified": false,
        "canUpgrade": false,
        "isAuditAccessExpired": false,
        "isEmailEnabled": false,
        "hasOptedOutOfEmail": false,
        "lastEnrolled": "2026-10-11T12:00:00Z",
        "isEnrolled": true,
        "mode": "audit"
      },
      "gradeData": {
        "isPassing": false
      },
      "certificate": {
        "availableDate": null,
        "isRestricted": false,
        "isEarned": false,
        "isDownloadable": false,
        "certPreviewUrl": null
      },
      "entitlement": {},
      "programs": {
        "relatedPrograms": []
      },
      "credit": {}
    }
  ],
  "suggestedCourses": [],
  "socialShareSettings": {
    "facebook": {
      "isEnabled": false,
      "socialBrand": null,
      "utmParams": null
    },
    "twitter": {
      "isEnabled": false,
      "socialBrand": null,
      "utmParams": null
    }
  },
  "unfulfilledEntitlements": []
};

export default harnessInit;
