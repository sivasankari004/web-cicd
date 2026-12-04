
pipeline {
    agent any

    environment {
        DOCKER_IMAGE = 'sivasankari0041/web-cicd'
        K8S_NAMESPACE = 'web-cicd2'
        K8S_DEPLOYMENT = 'webapp'
        K8S_CONTAINER = 'nginx'
        KUBECONFIG = '/var/lib/jenkins/.kube/config'
    }

    stages {
        stage('Clone Code') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/sivasankari004/web-cicd.git'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t $DOCKER_IMAGE:latest .'
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-creds',
                    usernameVariable: 'DOCKER_USER',
                    passwordVariable: 'DOCKER_PASS'
                )]) {
                    sh '''
                        echo "$DOCKER_PASS" | docker login \
                        -u "$DOCKER_USER" --password-stdin

                        docker push "$DOCKER_IMAGE:latest"
                        docker logout
                    '''
                }
            }
        }

        stage('Create Kubernetes Namespace') {
            steps {
                sh '''
                    kubectl create namespace $K8S_NAMESPACE \
                    --dry-run=client -o yaml | kubectl apply -f -
                '''
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                sh '''
                    kubectl set image deployment/$K8S_DEPLOYMENT \
                    $K8S_CONTAINER=$DOCKER_IMAGE:latest \
                    -n $K8S_NAMESPACE

                    kubectl rollout status deployment/$K8S_DEPLOYMENT \
                    -n $K8S_NAMESPACE --timeout=120s
                '''
            }
        }
    }
}
