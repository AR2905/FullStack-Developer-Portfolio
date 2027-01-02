# Deploy to AWS (Free)

Simplest free path: **EC2 t3.micro + Docker** (AWS Free Tier: 750 hours/month for 12 months).

## 1. Build and test locally
```bash
docker build -t ashish-portfolio .
docker run -p 3000:3000 ashish-portfolio
```
Open `http://localhost:3000`.

## 2. Push image to Docker Hub (free public repo)
```bash
docker login
docker tag ashish-portfolio <your-user>/ashish-portfolio:latest
docker push <your-user>/ashish-portfolio:latest
```

## 3. Create EC2 instance
- AWS Console → **EC2** → **Launch Instance**
- Name: `portfolio`
- AMI: **Ubuntu 24.04 LTS**
- Instance type: **t3.micro** (Free Tier eligible)
- Key pair: create new → download `.pem`
- Security group inbound rules:
  - **SSH (22)** → `My IP`
  - **HTTP (80)** → `Anywhere`
- Click **Launch**

## 4. Install Docker on the instance
```bash
ssh -i path/to/key.pem ubuntu@<public-ip>
sudo apt update && sudo apt install -y docker.io
```

## 5. Run your container
```bash
sudo docker pull <your-user>/ashish-portfolio:latest
sudo docker run -d --name portfolio --restart always -p 80:3000 <your-user>/ashish-portfolio:latest
```
Open `http://<public-ip>` — your portfolio is live.

## 6. Update later
```bash
docker build -t ashish-portfolio .
docker tag ashish-portfolio <your-user>/ashish-portfolio:latest
docker push <your-user>/ashish-portfolio:latest
```
Then on EC2:
```bash
sudo docker pull <your-user>/ashish-portfolio:latest
sudo docker rm -f portfolio
sudo docker run -d --name portfolio --restart always -p 80:3000 <your-user>/ashish-portfolio:latest
```

## Free tier tips
- Stop the EC2 instance when not using it (free hours are counted only while running).
- After 12 months, t3.micro costs a few dollars/month — stop or terminate to avoid charges.
- Elastic IP is free only while attached to a running instance; release it if unused.
- Optional: add a domain with Route 53 + HTTPS via Caddy later.
