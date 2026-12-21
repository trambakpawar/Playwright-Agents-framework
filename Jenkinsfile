pipeline {
  agent any

  tools {
    nodejs 'Node 22'
  }

  environment {
    CI = 'true'
  }

  stages {
    stage('Install dependencies') {
      steps {
        sh 'npm ci'
        sh 'npx playwright install chromium'
      }
    }

    stage('Playwright shards') {
      parallel {
        stage('Shard 1') {
          environment {
            SHARD_ID = '1'
            ALLURE_RESULTS_DIR = 'allure-results-1'
            PLAYWRIGHT_REPORT_DIR = 'playwright-report-1'
            PLAYWRIGHT_OUTPUT_DIR = 'test-results-1'
            JUNIT_OUTPUT_FILE = 'test-results/junit-1.xml'
            BLOB_REPORT_DIR = 'blob-report-1'
          }
          steps {
            sh 'npm test -- --shard=1/3'
          }
        }
        stage('Shard 2') {
          environment {
            SHARD_ID = '2'
            ALLURE_RESULTS_DIR = 'allure-results-2'
            PLAYWRIGHT_REPORT_DIR = 'playwright-report-2'
            PLAYWRIGHT_OUTPUT_DIR = 'test-results-2'
            JUNIT_OUTPUT_FILE = 'test-results/junit-2.xml'
            BLOB_REPORT_DIR = 'blob-report-2'
          }
          steps {
            sh 'npm test -- --shard=2/3'
          }
        }
        stage('Shard 3') {
          environment {
            SHARD_ID = '3'
            ALLURE_RESULTS_DIR = 'allure-results-3'
            PLAYWRIGHT_REPORT_DIR = 'playwright-report-3'
            PLAYWRIGHT_OUTPUT_DIR = 'test-results-3'
            JUNIT_OUTPUT_FILE = 'test-results/junit-3.xml'
            BLOB_REPORT_DIR = 'blob-report-3'
          }
          steps {
            sh 'npm test -- --shard=3/3'
          }
        }
      }
    }
  }

  post {
    always {
      junit testResults: 'test-results/*.xml', allowEmptyResults: true
      archiveArtifacts artifacts: 'playwright-report-*,allure-results-*,blob-report-*,test-results*/**', allowEmptyArchive: true
      script {
        sh '''
          mkdir -p allure-results
          for result_dir in allure-results-*; do
            [ -d "$result_dir" ] || continue
            cp -n "$result_dir"/* allure-results/ 2>/dev/null || true
          done
        '''
        allure includeProperties: false, results: [[path: 'allure-results']]
      }
    }
  }
}
