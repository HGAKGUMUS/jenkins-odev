pipeline {
    agent any

    stages {
        stage('Build') {
            steps {
                echo '=== BUILD asamasi ==='
                sh 'npm run build'
                sh 'cat dist/index.txt'
            }
        }

        stage('Test') {
            steps {
                echo '=== TEST asamasi ==='
                sh 'npm test'
            }
        }

        stage('Deploy') {
            steps {
                echo '=== DEPLOY asamasi ==='
                sh '''
                    mkdir -p /var/jenkins_home/deployed
                    cp dist/index.txt /var/jenkins_home/deployed/index.txt
                    echo "Deploy tamamlandi. Hedef klasor icerigi:"
                    ls -l /var/jenkins_home/deployed/
                    cat /var/jenkins_home/deployed/index.txt
                '''
            }
        }
    }
}