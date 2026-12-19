window.refs=`教程|Google 机器学习速成课|梯度下降|看学习率过大的反例|https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent?hl=zh-cn
视频|3Blue1Brown|梯度下降的几何图像|看误差函数如何随参数变化|https://www.3blue1brown.com/lessons/gradient-descent
代码|PyTorch|Quickstart|先看 Dataset 和 DataLoader 的输入形状|https://docs.pytorch.org/tutorials/beginner/basics/quickstart_tutorial.html
教程|Google 机器学习速成课|准确率、精确率与召回率|按混淆矩阵重算各项指标|https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall?hl=zh-cn
教程|scikit-learn|数据泄漏与常见错误|读 Data leakage 里的反例|https://scikit-learn.org/stable/common_pitfalls.html
教程|Google 机器学习速成课|拆分数据集|核对验证集与测试集的职责|https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets?hl=zh-cn
教程|动手学深度学习|6.2 图像卷积|手算互相关，再读边缘检测示例|https://zh-v2.d2l.ai/chapter_convolutional-neural-networks/conv-layer.html
教程|Stanford CS231n|卷积网络图解|看卷积层参数共享和尺寸计算|https://cs231n.github.io/convolutional-networks/
论文|He 等|ResNet|读图 2 与表 1，标记残差路径|https://arxiv.org/abs/1512.03385
代码|PyTorch|训练 CIFAR-10 分类器|对照网络定义和每类准确率|https://docs.pytorch.org/tutorials/beginner/blitz/cifar10_tutorial.html
教程|Hugging Face|分词器|对照编码和解码结果|https://huggingface.co/learn/llm-course/zh-CN/chapter2/4
教程|Hugging Face|BPE 分词算法|只做手工词对合并的示例|https://huggingface.co/learn/llm-course/zh-CN/chapter6/5
课程|Stanford CS336|从零构建语言模型|查阅分词和模型架构讲次|https://cs336.stanford.edu/
视频|3Blue1Brown|一步步理解注意力|重点跟踪一个查询的权重变化|https://www.3blue1brown.com/lessons/attention
论文|Vaswani 等|Attention Is All You Need|对照第 3.2 节和图 2|https://arxiv.org/abs/1706.03762
教程|动手学深度学习|10.7 Transformer|看多头注意力与残差连接的代码|https://zh-v2.d2l.ai/chapter_attention-mechanisms/transformer.html
视频|3Blue1Brown|GPT 如何工作|关注输出层与逐次生成|https://www.3blue1brown.com/lessons/gpt
代码|Hugging Face|因果语言建模|读预处理和标签移位说明|https://huggingface.co/docs/transformers/tasks/language_modeling
论文|Ouyang 等|InstructGPT|图 2 对比示范、排序与优化三个阶段|https://arxiv.org/abs/2203.02155
论文|Brown 等|Language Models are Few-Shot Learners|比较零样本与少样本提示的输入|https://arxiv.org/abs/2005.14165
论文|Dosovitskiy 等|Vision Transformer|图 1 追踪图像块的尺寸|https://arxiv.org/abs/2010.11929
论文|Radford 等|CLIP|对照图 1 和图 3 的训练伪代码|https://arxiv.org/abs/2103.00020
代码|Hugging Face|CLIP 模型用法|看 logits_per_image 和图文特征接口|https://huggingface.co/docs/transformers/model_doc/clip
视频|跟李沐学 AI|CLIP 论文精读|中文讲解，优先看图文匹配训练目标|https://www.bilibili.com/video/BV1SL4y1s7LQ
教程|动手学深度学习|4.7 反向传播|沿计算图标注梯度方向|https://zh-v2.d2l.ai/chapter_multilayer-perceptrons/backprop.html
代码|PyTorch|Autograd 自动微分|看 backward 与梯度累积|https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html
代码|PyTorch|优化模型参数|找到训练循环中的三条关键语句|https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html
教程|Google 机器学习速成课|L2 正则化|比较正则惩罚与拟合误差|https://developers.google.com/machine-learning/crash-course/overfitting/regularization?hl=zh-cn
代码|PyTorch|视觉迁移学习|对比固定特征与全模型微调|https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html
代码|scikit-learn|手写数字分类|运行混淆矩阵示例，查看误判|https://scikit-learn.org/stable/auto_examples/classification/plot_digits_classification.html
教程|动手学深度学习|13.3 目标检测和边界框|看中心点与角点两套坐标|https://zh-v2.d2l.ai/chapter_computer-vision/bounding-box.html
教程|动手学深度学习|13.4 锚框|重点读 IoU 与非极大值抑制|https://zh-v2.d2l.ai/chapter_computer-vision/anchor.html
论文|Ronneberger 等|U-Net|图 1 追踪下采样与跨层连接|https://arxiv.org/abs/1505.04597
论文|Hu 等|LoRA|图 1 对照两条矩阵乘法路径|https://arxiv.org/abs/2106.09685
代码|Hugging Face PEFT|LoRA 参数配置|查 r、lora_alpha 和 target_modules|https://huggingface.co/docs/peft/developer_guides/lora
教程|Hugging Face|KV 缓存策略|比较动态、静态与卸载缓存|https://huggingface.co/docs/transformers/kv_cache
论文|Ainslie 等|分组查询注意力 GQA|用图 2 辨别三种头共享方式|https://arxiv.org/abs/2305.13245
论文|Lewis 等|检索增强生成|看图 1，区分检索器和生成器|https://arxiv.org/abs/2005.11401
论文|Karpukhin 等|Dense Passage Retrieval|读双编码器与负例采样|https://arxiv.org/abs/2004.04906
论文|Liu 等|LLaVA 视觉指令微调|看架构图与两阶段训练|https://arxiv.org/abs/2304.08485
代码|Torchvision|图像与张量变换|查数据类型与数值区间约定|https://docs.pytorch.org/vision/stable/transforms.html
代码|Torchvision|Transforms v2 入门|用示例核对图像与张量形状|https://docs.pytorch.org/vision/stable/auto_examples/transforms/plot_transforms_getting_started.html
代码|Torchvision|ResNet-18 预训练权重|核对预处理尺寸、均值与标准差|https://docs.pytorch.org/vision/stable/models/generated/torchvision.models.resnet18.html
代码|Torchvision|检测与分割的联合变换|看边界框和掩码如何同步增强|https://docs.pytorch.org/vision/stable/auto_examples/transforms/plot_transforms_e2e.html
代码|PyTorch|实例分割微调|看 Dataset 需要返回的标注字段|https://docs.pytorch.org/tutorials/intermediate/torchvision_tutorial.html
论文|Redmon 等|YOLO 原始论文|看图 2 的网格预测思路|https://arxiv.org/abs/1506.02640
论文|Carion 等|DETR|图 1 对比一对一集合匹配|https://arxiv.org/abs/2005.12872
代码|PyTorch|检测器训练与评估|对照预测框、标签和分数|https://docs.pytorch.org/tutorials/intermediate/torchvision_tutorial.html
代码|Hugging Face|真实图像零样本分类|用 pipeline 替换模拟特征|https://huggingface.co/docs/transformers/en/tasks/zero_shot_image_classification
课程|跟李沐学 AI|中文论文精读目录|按 ResNet、ViT 和 Transformer 检索讲解|https://github.com/mli/paper-reading
课程|MIT 6.S191|深度学习基础讲座|看第一讲神经元与反向传播|https://www.youtube.com/watch?v=II4giR4vOOo`.split('\n').map(s=>s.split('|'))
