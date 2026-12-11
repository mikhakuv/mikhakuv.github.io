---
title: "Brief descriptions of the Millennium problems"
date: "2026-12-10"
---

AI-generated solutions to the Millennium problems are becoming frequent news, so I find it relevant to provide brief descriptions for each of the seven problems in a language that a graduate student like me would understand. For preparation, I used official notes provided by the Clay Mathematics Institute.
<h4>Poincaré conjecture</h4>
<i>Note: This is the first Millennium prize problem to have been solved; the proof provided by Grigori Perelman in 2002-2003 is verified and widely accepted by the mathematical community.</i>

Let $M$ be a closed (compact and without boundary), connected, orientable 3D manifold; 

Let $\gamma: [0,1] \to M\ |\ \gamma(0)=\gamma(1)=x_0$ be a <u>closed loop</u> on $M$ based at $x_0$.

Two closed loops $\gamma_1$ and $\gamma_2$ based at $x_0$ are <u>homotopic</u> if they can be continuously deformed into each other while keeping $x_0$ fixed.

<u>First homotopy group</u> of manifold $M$ and point $x_0\in M$ is a set of all loops on $M$ intersecting at $x_0$, identifying loops that are homotopic to each other. Denoted by $\pi_1(M)$ since choice of point $x_0$ makes no difference as long as the manifold is connected.

The conjecture says:

<div style="border: 1px solid #999; padding: 1rem; margin: 1rem 0;">
<center>
  If $\pi_1(M)=\{1\}$, then $M$ is topologically equivalent to 3D sphere.
</center>
</div>

Since $\pi_1(M)=\{1\}$ means that any 2 intersecting loops are homotopic, it also means that any loop is homotopic to a point as well (which is also a loop). So one may interpret this statement as:

If on a closed orientable 3D manifold any curve can be continuously deformed to a point, then there exists a continuous in both sides mapping of this manifold to a 3D sphere.

<h4>Navier-Stokes</h4>
<i>Note: In september 2026, OpenAI announced that a system of approximately 10000 coordinating AI agents produced a proof that shows a smooth divergence-free IC to develop blowup in finite time under appropriate external force. Verification of the proof is ongoing.</i>

Let us consider a system of equations in 3+1D:

$$
\begin{aligned}
\frac{\partial u_i}{\partial t} + \sum_{j=1}^{3} u_j \frac{\partial u_i}{\partial x_j} &= \nu \Delta u_i - \frac{\partial p}{\partial x_i} + f_i(x,t) \\
\mathrm{div}\, \textbf{u} = \sum_{i=1}^{3} \frac{\partial u_i}{\partial x_i} &= 0
\end{aligned}
$$

where $\nu>0$ is the viscosity coefficient, $\textbf{u}(\textbf{x},t)$ is a velocity vector, $p(\textbf{x},t)$ is pressure, $\textbf{f}(\textbf{x},t)$ is external force, $\textbf{x}\in\mathbb{T}^3$, $t\geq 0$. These equations represent Newton's second law for a fluid element and fluid incompressibility condition.

Initial condition is given by $\textbf{u}^0(\textbf{x})$ - smooth vector with zero divergence, and the spatial domain is considered periodic along all directions. We also impose condition on the external force: 

$$
|\partial_x^{\alpha}\partial_t^{m} \textbf{f}(\textbf{x},t)|\leq \frac{c_{\alpha, m, k}}{(1+t)^k}\ \forall \alpha, m, k
$$

So, the Navier-Stokes problem asks whether a smooth solution exists for any suitable initial condition. Therefore, there are two statements, and one of which is to be proven:

<div style="border: 1px solid #999; padding: 1rem; margin: 1rem 0;">
<center>
  <u>Existence and smoothness of Navier-Stokes solution</u>
  
  Let $\nu>0$, $\textbf{f}(\textbf{x},t)=0$, and $\textbf{u}^0(\textbf{x})$ be a smooth, periodic IC with zero divergence. Then there exist smooth solutions $\textbf{u}(\textbf{x},t)$ and $p(\textbf{x},t)$ on $\mathbb{T}^3\times[0,\infty)$ for the Navier-Stokes problem.
</center>
</div>

<div style="border: 1px solid #999; padding: 1rem; margin: 1rem 0;">
<center>
  <u>Breakdown of Navier-Stokes solution</u>
  
  Let $\nu>0$. Then there exist a smooth and zero-divergent initial condition $\textbf{u}^0(\textbf{x})$ and smooth, periodic external force $\textbf{f}$ such that on $\mathbb{T}^3\times[0,\infty)$ there exist no smooth solutions to the corresponding Navier-Stokes problem.
</center>
</div>

Interestingly, in 2D case, the existence and smoothness of a solution are proven, but in 3D it seems to be true for a small enough initial velocity. Numerical simulations for some 3D cases exhibit blowup, but since it may be also caused by numerical instability, it is hard to draw reliable conclusions.

<h4>Riemann hypothesis</h4>
<i>Note: In november 2026 a researcher affiliated with Anthropic, Levent Alpöge, released an AI-assisted proof of the hypothesis in a form of Lean code, consisting of roughly $1.7\cdot10^7$ lines. Verification and simplification of the proof are ongoing.</i>

<u>Riemann zeta function</u> -- function $\zeta(s) = \sum_{n=1}^{\infty}\frac{1}{n^s}\ \text{for}\ s\in\mathbb{C}\ |\ \text{Re}(s)>1$, it also has analytic continuation for $\text{Re}(s)\leq 1$

<u>Trivial zeros</u> of $\zeta(s)$ -- zeros occurring at negative even integers: $s=-2k,\ \text{where}\ k\in\mathbb{N}$

The hypothesis is as follows:
<div style="border: 1px solid #999; padding: 1rem; margin: 1rem 0;">
<center>
  The nontrivial zeros of function $\zeta(s)$ have real part $\frac{1}{2}$.
</center>
</div>

Riemann in his work stated that although this statement is likely to be true, he could not quickly find an appropriate proof and since it was unnecessary for the immediate goals of that study, he left the proof for future work.
The importance of this hypothesis comes from the connection between the zeros of the zeta function and the distribution of prime numbers. Riemann derived an explicit formula relating the number of primes below a given limit to the zeros of the zeta function. In particular, proving the hypothesis would establish a strong bound on the error when approximating the number of primes.

<h4>P versus NP</h4>
Since my background is less closely related to theoretical informatics than to the other mathematical fields discussed here, some explanations may involve simplifications or inaccuracies. Corrections are welcome.

First, lets introduce the concept of a Turing machine.

<u>Finite alphabet</u> $\Sigma$ -- a finite nonempty set with at least two elements; we denote $\Sigma^{*}$ as a set of finite strings over $\Sigma$.

<u>Language</u> $L$ over $\Sigma$ -- any subset of $\Sigma^{*}$.

<u>Deterministic Turing machine</u> $M$ -- a mathematical model of computation described by the tuple $(\Sigma, \Gamma, Q, \delta)$, where $\Sigma$ is an input alphabet, $\Gamma$ is extended alphabet, $Q=\{q_0, q_{\text{accept}}, q_{\text{reject}},\cdots\}$ is a set of states, $\delta$ is a transition function: $\delta(q,s) = (q', s', h)$.
The machine operates on an infinite tape divided into cells, each containing a symbol from $\Gamma$. At each step, depending on its current state $q$ and the symbol $s$ under the tape head, it writes a new symbol $s'$, changes its state to $q'$, and moves the tape head one cell to the left or right.

<u>Non-deterministic Turing machine</u> -- a Turing machine in which a given state and tape symbol can correspond to multiple possible transitions. The machine accepts an input if at least one sequence of possible transitions leads to the accepting state.

Also, we need to classify languages based on how a given Turing machine behaves.

Turing machine $M$ <u>accepts</u> $w\in\Sigma^{*}$ if the computation ends in the accepting state $q_{\text{accept}}$ after a finite number of steps. For a non-deterministic machine this means that at least one computational branch reaches $q_{\text{accept}}$.

<u>Language accepted by $M$</u> -- $L(M) = \{w\in\Sigma^{*} | M\ \text{accepts}\ w\}$.

<u>Worst case run time of $M$</u> for a string with length $n$ -- $T_{M}(n) = \max\{t_{M}(w) | w\in\Sigma^n\}$, where $t_{M}(w)$ is the number of steps in computation; $\Sigma^n$ is a set of all strings of length n.
For a non-deterministic Turing machine, there may be multiple computational branches and $T_{M}(n)$ is a maximum among all of them.

<u>Class of languages that run in a polynomial time on a deterministic Turing machine</u> -- $P=\{L | \exists M\ \text{that runs in polynomial time}\ (T_{M}(n)\leq n^k + k)\ \text{such that}\ L=L(M)\}$.

Similarly, $NP$ denotes <u>class of languages that run in a polynomial time on a non-deterministic Turing machine</u>.

Finally, the question under consideration is:

<div style="border: 1px solid #999; padding: 1rem; margin: 1rem 0;">
<center>
  Does $P = NP$ ?
</center>
</div>

A common interpretation of this problem is: "Are there decision problems for which a proposed solution can be checked efficiently, but finding such a solution cannot be done efficiently by any algorithm?"

<h4>Hodge conjecture</h4>
From my point of view, this is the most arduous among the problems to explain, however it basically implies that on a good enough manifold one particular class of differential forms can be represented (at the level of cohomology) by a linear combination of other classes which are manufactured from closed cycles on the manifold using the Poincaré duality, and the coefficients in the representation are rational.

Let us consider a complex manifold $X$ of complex dimension $N$ (and hence real dimension $2N$). Since $X$ is a complex manifold, its tangent space can be complexified and decomposed into subspaces, corresponding to holomorphic and antiholomorphic directions. In coordinates $z_j=x_j+i y_j$ the directions are defined by $\frac{\partial}{\partial z_j}$ and $\frac{\partial}{\partial \bar{z_j}}$.

<u>Differential $(p,q)$-form on $X$</u> -- a mapping that returns a number for any given $p$ holomorphic vectors and $q$ antiholomorphic vectors from tangent space; denoted by $\omega^{(p,q)}=\sum a_{i_1\cdots i_p,j_1\cdots j_q}(z,\bar{z}) dz_{i_1}\wedge\cdots \wedge dz_{i_p}\wedge d\bar{z}_{j_1}\wedge\cdots \wedge d\bar{z}_{j_q}$.

$\Omega^n = \bigoplus_{p+q=n}\Omega^{(p,q)}$ -- all differential n-forms on $X$.

<u>Exterior derivative</u> -- a differential operator that maps an $n$-form to an $(n+1)$-form, denoted by $d:\Omega^n\to \Omega^{n+1}$; since we consider a complex manifold: $d=\partial+\bar{\partial}$, where $\partial:\Omega^{(p,q)}\to \Omega^{(p+1,q)}$ and $\bar{\partial}:\Omega^{(p,q)}\to \Omega^{(p,q+1)}$.

Differential form $\omega\in\Omega^n$ is <u>closed</u> if $d\omega=0$;

Differential form $\omega\in\Omega^n$ is <u>exact</u> if $\exists \alpha\in\Omega^{n-1} | \omega=d\alpha$. One may notice that any exact form is closed, but not any closed form is exact.

<u>$n$-th homology group of $X$</u> -- quotient group of closed $n$-dimensional cycles on X, which does not distinguish two cycles if their difference is a boundary of $(n+1)$-dimensional object; denoted by $H_n(X,\mathbb{Z})$.

<u>$n$-th cohomology group of $X$</u> -- quotient group of closed differential $n$-forms on X which does not distinguish two forms if their difference is an exact form; denoted by $H^n(X,\mathbb{C})$.

Similarly we define $H^{(p,q)}$ -- quotient group of differential $(p,q)$-forms $\omega$ such that $\bar{\partial}\omega=0$, and we do not distinguish $\omega_1$ and $\omega_2$ if $\omega_1-\omega_2=\bar{\partial}\alpha$ for some $\alpha\in\Omega^{(p,q-1)}$.

Interestingly, $H^n = \bigoplus_{p+q=n} H^{(p,q)}$ is true only for some manifolds.

Now, let $Z$ be a submanifold of $X$ with complex dimension $N-p$; $Z$ can be decomposed as $Z=\sum_i n_i Z_i$, where $n_i\in\mathbb{Z}$ and $Z_i$ are irreducible algebraic subvarieties (subsets defined by polynomial equations in projective coordinates).

<u>Fundamental homology class</u> of a submanifold $Z$ -- element of the corresponding homology group $[Z]\in H_{2N-2p}(X,\mathbb{Z})$.

<u>Poincaré duality</u> -- an isomorphism between homology and cohomology groups, $PD: H_{2N-2p}(X,\mathbb{Z})\to H^{2p}(X,\mathbb{Z})$

<u>Cohomology class</u> -- $cl(Z)=PD([Z])$.

<u>Hodge class</u> -- rational cohomology class whose complexification belongs entirely to the $(p,p)$-component of the Hodge decomposition: $H^{2p}(X,\mathbb{Q})\bigcap H^{(p,p)}(X)$.

Finally, the Hodge conjecture suggests:

<div style="border: 1px solid #999; padding: 1rem; margin: 1rem 0;">
<center>
  On a projective smooth manifold $X$ defined as a solution set of a system of polynomial equations, any Hodge class is a rational combination of cohomology classes corresponding to subsets $Z_i\subseteq X$.
</center>
</div>

<h4>Birch and Swinnerton-Dyer conjecture</h4>

<u>Elliptic curve</u> $E$ -- curve defined by equation $y^2 = x^3 + ax + b$, where $a,b\in \mathbb{Z}$.
Interestingly, if a line with rational coefficients intersects an elliptic curve at two rational points, then the third intersection point (counting multiplicity) also has rational coordinates.

For a prime number $p$, let us denote $N_p$ -- number of solutions $(x,y)$ to the equation $y^2 = x^3 + ax + b\ \mod p$ and $a_p=p-N_p$

Next, let us denote $P(X)=\prod_{\text{prime }p\leq X}\frac{N_p}{p}$; in numerical experiments Birch and Swinnerton-Dyer observed that if corresponding curve $E$ has infinitely many rational points, $P(X)$ asymptotically grows as $X$ increases. The conjecture is generalization of this observation.

<u>Incomplete $L$-series</u> of a curve $E$ -- $L(E,s) = \prod_{p\nmid 2\Delta} (1 - a_p p^{-s} + p^{1-2s})^{-1}$, where $p\nmid 2\Delta$ stands for prime numbers excluding those dividing $2\Delta=-32(4a^3+27b^2)$.

Therefore, the conjecture is:

<div style="border: 1px solid #999; padding: 1rem; margin: 1rem 0;">
<center>
  Taylor expansion of $L(E,s)$ at $s=1$ has the form: $$L(E,s)=c(s-1)^r + \mathcal{O}((s-1)^{r+1}),$$ where $r$ is rank of the elliptic curve 
  
  ($r=0$ for a curve with finite number of rational points).
</center>
</div>

In particular, the elliptic curve $E$ has infinitely many rational points $\Leftrightarrow$ $L(E,1)=0$.

<h4>Yang-Mills existence and mass gap</h4>
This problem stands out from the others, since it does not imply yes/no answer with a proof, instead it requires developing a specific theory and demonstrating that it possesses certain physical properties.
First, lets describe the properties:

<u>Mass gap</u> -- constant $\Delta>0$ such that every excitation of the vacuum state has energy at least $\Delta$; the mass gap is required in order to explain why strong force is strong enough to bind quarks together, but at the same time short ranged.

<u>Quark confinement</u> -- quarks and gluons cannot be observed as isolated physical particles; it is required to explain why individual quarks were never observed.

<u>Asymptotic freedom</u> -- the property that the effective interaction strength of a gauge theory decreases at increasingly short distances.

So, the <u>quantum Yang-Mills theory</u> -- theory which describes behavior of elementary particles and forces between them, accounting for quark confinement and asymptotic freedom.

<u>Gauge group</u> $G$ -- a group describing local internal symmetry transformations of the fields, under which the physical observables remain invariant.

Therefore, the problem can be defined as:

<div style="border: 1px solid #999; padding: 1rem; margin: 1rem 0;">
<center>
  Prove that for any compact simple gauge group $G$, a non-trivial quantum Yang-Mills theory exists on $\mathbb{R}^4$ and has a mass gap $\Delta>0$.
</center>
</div>