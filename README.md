# Node.js App Deployment Using Jenkinsfile CI/CD Pipeline

This guide walks through deploying a **Node.js** web application (`app.js`) to an **AWS EC2 Ubuntu** target server using a declarative **Jenkinsfile** CI/CD pipeline, including the **manual installation of Node.js, npm, and PM2** on the target server.

---

## Architecture & Repository Files

- **Source Repository:** `https://github.com/Akshay21588/node-js-app-CICD.git` (`main` branch)
- **Jenkins Server:** EC2 Ubuntu instance running Jenkins on port `8080`
- **Target App Server:** EC2 Ubuntu instance (`184.198.218.211`) running the Node.js app on port `3000`
- **Process Manager:** `pm2`
- **Key Files:**
  - `app.js` — Node.js HTTP server serving the **AETHER** web app on port `3000`
  - `package.json` — Project metadata and dependencies (`express`)
  - `jenkinsfile` — Declarative CI/CD pipeline definition

---

## Prerequisites

1. A running **Jenkins server** on AWS EC2 (port `8080` open).
2. A running **Target EC2 Ubuntu server** where the Node.js app will be deployed (ports `22` and `3000` open in its Security Group).
3. **SSH Agent** plugin installed in Jenkins.
4. Your target server's `.pem` private key file.

![Jenkins Dashboard](./images/Screenshot%202027-01-02%20175843.png)

---

## Step 1: Manual Installation on Target EC2 Server (Node.js, npm & PM2)

Before running the Jenkins pipeline, **Node.js (with npm)** and **PM2** must be installed manually on the target EC2 server (`js-app-server`).

SSH into your target server and run:

1. **Install Node.js LTS and npm** (via NodeSource):

   ```bash
   curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash - && sudo apt install -y nodejs
   ```

   ![Install Node.js and npm](./images/Screenshot%202027-01-02%20183502.png)

2. **Install PM2 globally** using `npm`:

   ```bash
   sudo npm install -g pm2
   ```

   ![Install PM2 Globally](./images/Screenshot%202027-01-02%20183617.png)

3. **Verify the installations:**

   ```bash
   node -v
   pm2 -v
   ```

   ![Verify Node.js and PM2 Versions](./images/Screenshot%202027-01-02%20183712.png)

   *(Installed versions: Node.js `v26.15.1`, PM2 `7.1.4`)*

---

## Step 2: Configure Passwordless Sudo for Jenkins (Optional)

If Jenkins needs elevated permissions on the Jenkins server, edit the sudoers file:

```bash
sudo vim /etc/sudoers
```

![Edit sudoers command](./images/Screenshot%202027-01-02%20183018.png)

Add the following line under `# User privilege specification`:

```text
jenkins ALL=(ALL:ALL) NOPASSWD:ALL
```

![Sudoers configuration](./images/Screenshot%202027-01-02%20182948.png)

---

## Step 3: Add Target Server SSH Credentials in Jenkins

1. Go to **Manage Jenkins** → **Credentials**.

   ![Manage Jenkins Credentials](./images/Screenshot%202027-01-02%20181054.png)

2. Click **Add Credentials** and choose **SSH Username with private key**.

   ![Add SSH Credentials Type](./images/Screenshot%202027-01-02%20181124.png)

3. Set the following fields:
   - **Scope:** Global
   - **ID:** `js-server-key` (must match `SSH_CREDENTIAL` in your `jenkinsfile`)
   - **Username:** `ubuntu`
   - **Private Key:** Select **Enter directly**

   ![Configure SSH Credential ID and Username](./images/Screenshot%202027-01-02%20181218.png)

   ![Enter Private Key Directly](./images/Screenshot%202027-01-02%20181230.png)

4. Copy your target server `.pem` key to the Jenkins server (if reading it from there) using `scp`, verify it, and view its contents:

   ```bash
   scp -i <jenkins-key>.pem <target-key>.pem ubuntu@<JENKINS_IP>:/home/ubuntu
   ls
   cat tool_key.pem
   ```

   ![SCP Key to Jenkins Server](./images/Screenshot%202027-01-02%20182306.png)

   ![Verify Key File](./images/Screenshot%202027-01-02%20182351.png)

   ![View Private Key](./images/Screenshot%202027-01-02%20182436.png)

   > **Security Note:** Never commit private `.pem` keys to Git or share them publicly. Paste the full key (including `-----BEGIN RSA PRIVATE KEY-----` and `-----END RSA PRIVATE KEY-----`) directly into Jenkins Credentials.

5. Paste the private key into Jenkins and click **Create**.

   ![Paste Private Key into Jenkins](./images/Screenshot%202027-01-02%20182505.png)

   ![Saved Jenkins Credentials](./images/Screenshot%202027-01-02%20182516.png)

---

## Step 4: Create the Jenkins Pipeline Job

1. From the Jenkins dashboard, click **New Item**, enter a name (e.g., `node-app-deployment`), select **Pipeline**, and click **OK**.

   ![Create New Pipeline Job](./images/Screenshot%202027-01-02%20180043.png)

2. Under **General**, add a description for the pipeline.

   ![Pipeline General Description](./images/Screenshot%202027-01-02%20180258.png)

3. Under **Triggers**, enable **GitHub hook trigger for GITScm polling** (so pushes to GitHub can trigger builds automatically).

   ![GitHub Hook Trigger](./images/Screenshot%202027-01-02%20180323.png)

4. Under **Pipeline**, set:
   - **Definition:** `Pipeline script from SCM`
   - **SCM:** `Git`
   - **Repository URL:** `https://github.com/Akshay21588/node-js-app-CICD.git`

   ![GitHub Repository URL](./images/Screenshot%202027-01-02%20182732.png)

   ![Configure SCM Repository](./images/Screenshot%202027-01-02%20180339.png)

5. Set **Branch Specifier** to `*/main` and **Script Path** to `jenkinsfile`, then click **Save**.

   ![Branch Specifier and Script Path](./images/Screenshot%202027-01-02%20180350.png)

---

## Step 5: Configure the `jenkinsfile` and Push to GitHub

The `jenkinsfile` defines three stages:
1. **Clone Repository** — Pulls the `main` branch from GitHub.
2. **Upload Files to target-server** — Creates `/home/ubuntu/node-app` and copies project files via `scp` using the `sshagent` plugin and `js-server-key`.
3. **Install Dependencies & Start App on the target server** — Runs `npm install` and starts/restarts the app with `pm2`.

```groovy
pipeline {
    agent any

    environment {
        SERVER_IP      = '184.198.218.211'
        SSH_CREDENTIAL = 'js-server-key'
        REPO_URL       = 'https://github.com/Akshay21588/node-js-app-CICD.git'
        BRANCH         = 'main'
        REMOTE_USER    = 'ubuntu'
        REMOTE_PATH    = '/home/ubuntu/node-app'
    }

    stages {
        stage('Clone Repository') {
            steps {
                git branch: "${BRANCH}", url: "${REPO_URL}"
            }
        }

        stage('Upload Files to target-server') {
            steps {
                sshagent([SSH_CREDENTIAL]) {
                    sh """
                        ssh -o StrictHostKeyChecking=no ${REMOTE_USER}@${SERVER_IP} 'mkdir -p ${REMOTE_PATH}'
                        scp -o StrictHostKeyChecking=no -r * ${REMOTE_USER}@${SERVER_IP}:${REMOTE_PATH}/
                    """
                }
            }
        }

        stage('Install Dependencies & Start App on the target server') {
            steps {
                sshagent([SSH_CREDENTIAL]) {
                    sh """
                        ssh -o StrictHostKeyChecking=no ${REMOTE_USER}@${SERVER_IP} '
                            cd ${REMOTE_PATH} &&
                            npm install &&
                            pm2 start app.js --name node-app || pm2 restart node-app
                        '
                    """
                }
            }
        }
    }

    post {
        success {
            echo '✅ Application deployed successfully!'
        }
        failure {
            echo '❌ Deployment failed.'
        }
    }
}
```

![Jenkinsfile in VS Code](./images/Screenshot%202027-01-02%20180947.png)

Commit and push your updated `jenkinsfile` to GitHub:

```bash
git add . && git commit -m "jenkinsfile updated" && git push
```

![Push Jenkinsfile to GitHub](./images/Screenshot%202027-01-02%20184240.png)

---

## Step 6: Run the Pipeline & Troubleshoot

1. Open the `node-app-deployment` job in Jenkins and click **Build Now**.

   ![Pipeline Job Overview](./images/Screenshot%202027-01-02%20184306.png)

   ![Build Triggered](./images/Screenshot%202027-01-02%20184316.png)

2. **Troubleshooting Build Failure (Build #9):**
   If you see `ERROR: Failed to run ssh-add ... error in libcrypto`, check that the SSH private key pasted into Jenkins Credentials (`js-server-key`) is complete, valid, and has no missing/extra characters or line breaks.

   ![Build #9 Console Failure](./images/Screenshot%202027-01-02%20184857.png)

   ![Build Menu Options](./images/Screenshot%202027-01-02%20184759.png)

3. After fixing the credential, run **Build #10** and verify it succeeds.

   ![Build #10 Running](./images/Screenshot%202027-01-02%20184729.png)

   ![Build #10 Succeeded](./images/Screenshot%202027-01-02%20184741.png)

   ![Build #10 Console Output](./images/Screenshot%202027-01-02%20184841.png)

---

## Step 7: Verify Deployment

1. On the target EC2 server, confirm the `node-app` directory was created and populated:

   ```bash
   ls
   ```

   ![Verify node-app Directory](./images/Screenshot%202027-01-02%20184910.png)

2. Copy the **Public IPv4 address** of the target EC2 instance (`184.198.218.211`).

   ![Copy Target Server Public IPv4](./images/Screenshot%202027-01-02%20184931.png)

3. Open your browser and visit:

   ```text
   http://<TARGET_SERVER_PUBLIC_IP>:3000
   ```

   ![Live Node.js Application](./images/Screenshot%202027-01-02%20185000.png)

The **AETHER** Node.js application is now live and managed by **PM2**!
