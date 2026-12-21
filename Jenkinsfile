pipeline {
  agent any

  triggers {
    cron('H 2 * * *')
  }

  tools {
    nodejs 'Node 22'
  }

  environment {
    CI = 'true'
  }

  stages {
    stage('Install dependencies and browsers') {
      steps {
        checkout scm
        sh 'npm ci'
        sh 'npx playwright install chromium firefox webkit'
      }
    }

    stage('Playwright browser and shard matrix') {
      matrix {
        axes {
          axis {
            name 'BROWSER'
            values 'chromium', 'firefox', 'webkit'
          }
          axis {
            name 'SHARD'
            values '1', '2', '3'
          }
        }

        stages {
          stage('Run shard') {
            steps {
              sh '''
                export SHARD_ID="${BROWSER}-${SHARD}"
                export ALLURE_RESULTS_DIR="allure-results-${BROWSER}-${SHARD}"
                export PLAYWRIGHT_REPORT_DIR="playwright-report-${BROWSER}-${SHARD}"
                export PLAYWRIGHT_OUTPUT_DIR="test-results-${BROWSER}-${SHARD}"
                export JUNIT_OUTPUT_FILE="test-results-${BROWSER}-${SHARD}/junit.xml"
                export BLOB_REPORT_DIR="blob-report-${BROWSER}-${SHARD}"
                npm test -- --shard="${SHARD}/3"
              '''
            }
          }
        }
      }
    }

    stage('Build merged reports') {
      steps {
        sh '''
          mkdir -p all-blob-reports allure-results
          for report_dir in blob-report-*; do
            [ -d "$report_dir" ] || continue
            cp "$report_dir"/*.zip all-blob-reports/ 2>/dev/null || true
          done
          for result_dir in allure-results-*; do
            [ -d "$result_dir" ] || continue
            cp "$result_dir"/* allure-results/ 2>/dev/null || true
          done
          if [ -n "$(find all-blob-reports -name '*.zip' -print -quit)" ]; then
            npx playwright merge-reports --reporter=html all-blob-reports
          fi
          if [ -n "$(find allure-results -type f -print -quit)" ]; then
            npm run allure:generate
          fi
        '''
      }
    }
  }

  post {
    always {
      junit testResults: 'test-results-*/junit.xml', allowEmptyResults: true
      archiveArtifacts artifacts: 'playwright-report*,allure-results*,allure-report,blob-report-*,all-blob-reports,test-results-*/**', allowEmptyArchive: true
      script {
        if (fileExists('allure-results')) {
          allure includeProperties: false, results: [[path: 'allure-results']]
        }
      }
    }
  }
}
