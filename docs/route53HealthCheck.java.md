# `route53HealthCheck` Submodule <a name="`route53HealthCheck` Submodule" id="@cdktn/provider-aws.route53HealthCheck"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### Route53HealthCheck <a name="Route53HealthCheck" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check | aws_route53_health_check}.

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer"></a>

```java
import io.cdktn.providers.aws.route53_health_check.Route53HealthCheck;

Route53HealthCheck.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .type(java.lang.String)
//  .childHealthchecks(java.util.List<java.lang.String>)
//  .childHealthThreshold(java.lang.Number)
//  .cloudwatchAlarmName(java.lang.String)
//  .cloudwatchAlarmRegion(java.lang.String)
//  .disabled(java.lang.Boolean|IResolvable)
//  .enableSni(java.lang.Boolean|IResolvable)
//  .failureThreshold(java.lang.Number)
//  .fqdn(java.lang.String)
//  .id(java.lang.String)
//  .insufficientDataHealthStatus(java.lang.String)
//  .invertHealthcheck(java.lang.Boolean|IResolvable)
//  .ipAddress(java.lang.String)
//  .measureLatency(java.lang.Boolean|IResolvable)
//  .port(java.lang.Number)
//  .referenceName(java.lang.String)
//  .regions(java.util.List<java.lang.String>)
//  .requestInterval(java.lang.Number)
//  .resourcePath(java.lang.String)
//  .routingControlArn(java.lang.String)
//  .searchString(java.lang.String)
//  .tags(java.util.Map<java.lang.String, java.lang.String>)
//  .tagsAll(java.util.Map<java.lang.String, java.lang.String>)
//  .triggers(java.util.Map<java.lang.String, java.lang.String>)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.type">type</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#type \| Route53HealthCheck#type}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.childHealthchecks">childHealthchecks</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#child_healthchecks \| Route53HealthCheck#child_healthchecks}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.childHealthThreshold">childHealthThreshold</a></code> | <code>java.lang.Number</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#child_health_threshold \| Route53HealthCheck#child_health_threshold}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.cloudwatchAlarmName">cloudwatchAlarmName</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#cloudwatch_alarm_name \| Route53HealthCheck#cloudwatch_alarm_name}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.cloudwatchAlarmRegion">cloudwatchAlarmRegion</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#cloudwatch_alarm_region \| Route53HealthCheck#cloudwatch_alarm_region}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.disabled">disabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#disabled \| Route53HealthCheck#disabled}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.enableSni">enableSni</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#enable_sni \| Route53HealthCheck#enable_sni}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.failureThreshold">failureThreshold</a></code> | <code>java.lang.Number</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#failure_threshold \| Route53HealthCheck#failure_threshold}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.fqdn">fqdn</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#fqdn \| Route53HealthCheck#fqdn}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#id \| Route53HealthCheck#id}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.insufficientDataHealthStatus">insufficientDataHealthStatus</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#insufficient_data_health_status \| Route53HealthCheck#insufficient_data_health_status}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.invertHealthcheck">invertHealthcheck</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#invert_healthcheck \| Route53HealthCheck#invert_healthcheck}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.ipAddress">ipAddress</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#ip_address \| Route53HealthCheck#ip_address}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.measureLatency">measureLatency</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#measure_latency \| Route53HealthCheck#measure_latency}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.port">port</a></code> | <code>java.lang.Number</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#port \| Route53HealthCheck#port}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.referenceName">referenceName</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#reference_name \| Route53HealthCheck#reference_name}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.regions">regions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#regions \| Route53HealthCheck#regions}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.requestInterval">requestInterval</a></code> | <code>java.lang.Number</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#request_interval \| Route53HealthCheck#request_interval}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.resourcePath">resourcePath</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#resource_path \| Route53HealthCheck#resource_path}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.routingControlArn">routingControlArn</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#routing_control_arn \| Route53HealthCheck#routing_control_arn}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.searchString">searchString</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#search_string \| Route53HealthCheck#search_string}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.tags">tags</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#tags \| Route53HealthCheck#tags}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.tagsAll">tagsAll</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#tags_all \| Route53HealthCheck#tags_all}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.triggers">triggers</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#triggers \| Route53HealthCheck#triggers}. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.type"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#type | Route53HealthCheck#type}.

---

##### `childHealthchecks`<sup>Optional</sup> <a name="childHealthchecks" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.childHealthchecks"></a>

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#child_healthchecks | Route53HealthCheck#child_healthchecks}.

---

##### `childHealthThreshold`<sup>Optional</sup> <a name="childHealthThreshold" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.childHealthThreshold"></a>

- *Type:* java.lang.Number

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#child_health_threshold | Route53HealthCheck#child_health_threshold}.

---

##### `cloudwatchAlarmName`<sup>Optional</sup> <a name="cloudwatchAlarmName" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.cloudwatchAlarmName"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#cloudwatch_alarm_name | Route53HealthCheck#cloudwatch_alarm_name}.

---

##### `cloudwatchAlarmRegion`<sup>Optional</sup> <a name="cloudwatchAlarmRegion" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.cloudwatchAlarmRegion"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#cloudwatch_alarm_region | Route53HealthCheck#cloudwatch_alarm_region}.

---

##### `disabled`<sup>Optional</sup> <a name="disabled" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.disabled"></a>

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#disabled | Route53HealthCheck#disabled}.

---

##### `enableSni`<sup>Optional</sup> <a name="enableSni" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.enableSni"></a>

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#enable_sni | Route53HealthCheck#enable_sni}.

---

##### `failureThreshold`<sup>Optional</sup> <a name="failureThreshold" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.failureThreshold"></a>

- *Type:* java.lang.Number

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#failure_threshold | Route53HealthCheck#failure_threshold}.

---

##### `fqdn`<sup>Optional</sup> <a name="fqdn" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.fqdn"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#fqdn | Route53HealthCheck#fqdn}.

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.id"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#id | Route53HealthCheck#id}.

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `insufficientDataHealthStatus`<sup>Optional</sup> <a name="insufficientDataHealthStatus" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.insufficientDataHealthStatus"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#insufficient_data_health_status | Route53HealthCheck#insufficient_data_health_status}.

---

##### `invertHealthcheck`<sup>Optional</sup> <a name="invertHealthcheck" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.invertHealthcheck"></a>

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#invert_healthcheck | Route53HealthCheck#invert_healthcheck}.

---

##### `ipAddress`<sup>Optional</sup> <a name="ipAddress" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.ipAddress"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#ip_address | Route53HealthCheck#ip_address}.

---

##### `measureLatency`<sup>Optional</sup> <a name="measureLatency" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.measureLatency"></a>

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#measure_latency | Route53HealthCheck#measure_latency}.

---

##### `port`<sup>Optional</sup> <a name="port" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.port"></a>

- *Type:* java.lang.Number

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#port | Route53HealthCheck#port}.

---

##### `referenceName`<sup>Optional</sup> <a name="referenceName" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.referenceName"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#reference_name | Route53HealthCheck#reference_name}.

---

##### `regions`<sup>Optional</sup> <a name="regions" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.regions"></a>

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#regions | Route53HealthCheck#regions}.

---

##### `requestInterval`<sup>Optional</sup> <a name="requestInterval" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.requestInterval"></a>

- *Type:* java.lang.Number

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#request_interval | Route53HealthCheck#request_interval}.

---

##### `resourcePath`<sup>Optional</sup> <a name="resourcePath" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.resourcePath"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#resource_path | Route53HealthCheck#resource_path}.

---

##### `routingControlArn`<sup>Optional</sup> <a name="routingControlArn" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.routingControlArn"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#routing_control_arn | Route53HealthCheck#routing_control_arn}.

---

##### `searchString`<sup>Optional</sup> <a name="searchString" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.searchString"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#search_string | Route53HealthCheck#search_string}.

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.tags"></a>

- *Type:* java.util.Map<java.lang.String, java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#tags | Route53HealthCheck#tags}.

---

##### `tagsAll`<sup>Optional</sup> <a name="tagsAll" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.tagsAll"></a>

- *Type:* java.util.Map<java.lang.String, java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#tags_all | Route53HealthCheck#tags_all}.

---

##### `triggers`<sup>Optional</sup> <a name="triggers" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.Initializer.parameter.triggers"></a>

- *Type:* java.util.Map<java.lang.String, java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#triggers | Route53HealthCheck#triggers}.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetChildHealthchecks">resetChildHealthchecks</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetChildHealthThreshold">resetChildHealthThreshold</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetCloudwatchAlarmName">resetCloudwatchAlarmName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetCloudwatchAlarmRegion">resetCloudwatchAlarmRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetDisabled">resetDisabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetEnableSni">resetEnableSni</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetFailureThreshold">resetFailureThreshold</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetFqdn">resetFqdn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetId">resetId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetInsufficientDataHealthStatus">resetInsufficientDataHealthStatus</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetInvertHealthcheck">resetInvertHealthcheck</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetIpAddress">resetIpAddress</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetMeasureLatency">resetMeasureLatency</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetPort">resetPort</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetReferenceName">resetReferenceName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetRegions">resetRegions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetRequestInterval">resetRequestInterval</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetResourcePath">resetResourcePath</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetRoutingControlArn">resetRoutingControlArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetSearchString">resetSearchString</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetTags">resetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetTagsAll">resetTagsAll</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetTriggers">resetTriggers</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `resetChildHealthchecks` <a name="resetChildHealthchecks" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetChildHealthchecks"></a>

```java
public void resetChildHealthchecks()
```

##### `resetChildHealthThreshold` <a name="resetChildHealthThreshold" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetChildHealthThreshold"></a>

```java
public void resetChildHealthThreshold()
```

##### `resetCloudwatchAlarmName` <a name="resetCloudwatchAlarmName" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetCloudwatchAlarmName"></a>

```java
public void resetCloudwatchAlarmName()
```

##### `resetCloudwatchAlarmRegion` <a name="resetCloudwatchAlarmRegion" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetCloudwatchAlarmRegion"></a>

```java
public void resetCloudwatchAlarmRegion()
```

##### `resetDisabled` <a name="resetDisabled" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetDisabled"></a>

```java
public void resetDisabled()
```

##### `resetEnableSni` <a name="resetEnableSni" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetEnableSni"></a>

```java
public void resetEnableSni()
```

##### `resetFailureThreshold` <a name="resetFailureThreshold" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetFailureThreshold"></a>

```java
public void resetFailureThreshold()
```

##### `resetFqdn` <a name="resetFqdn" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetFqdn"></a>

```java
public void resetFqdn()
```

##### `resetId` <a name="resetId" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetId"></a>

```java
public void resetId()
```

##### `resetInsufficientDataHealthStatus` <a name="resetInsufficientDataHealthStatus" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetInsufficientDataHealthStatus"></a>

```java
public void resetInsufficientDataHealthStatus()
```

##### `resetInvertHealthcheck` <a name="resetInvertHealthcheck" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetInvertHealthcheck"></a>

```java
public void resetInvertHealthcheck()
```

##### `resetIpAddress` <a name="resetIpAddress" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetIpAddress"></a>

```java
public void resetIpAddress()
```

##### `resetMeasureLatency` <a name="resetMeasureLatency" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetMeasureLatency"></a>

```java
public void resetMeasureLatency()
```

##### `resetPort` <a name="resetPort" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetPort"></a>

```java
public void resetPort()
```

##### `resetReferenceName` <a name="resetReferenceName" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetReferenceName"></a>

```java
public void resetReferenceName()
```

##### `resetRegions` <a name="resetRegions" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetRegions"></a>

```java
public void resetRegions()
```

##### `resetRequestInterval` <a name="resetRequestInterval" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetRequestInterval"></a>

```java
public void resetRequestInterval()
```

##### `resetResourcePath` <a name="resetResourcePath" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetResourcePath"></a>

```java
public void resetResourcePath()
```

##### `resetRoutingControlArn` <a name="resetRoutingControlArn" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetRoutingControlArn"></a>

```java
public void resetRoutingControlArn()
```

##### `resetSearchString` <a name="resetSearchString" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetSearchString"></a>

```java
public void resetSearchString()
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetTags"></a>

```java
public void resetTags()
```

##### `resetTagsAll` <a name="resetTagsAll" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetTagsAll"></a>

```java
public void resetTagsAll()
```

##### `resetTriggers` <a name="resetTriggers" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.resetTriggers"></a>

```java
public void resetTriggers()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a Route53HealthCheck resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.isConstruct"></a>

```java
import io.cdktn.providers.aws.route53_health_check.Route53HealthCheck;

Route53HealthCheck.isConstruct(java.lang.Object x)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.isTerraformElement"></a>

```java
import io.cdktn.providers.aws.route53_health_check.Route53HealthCheck;

Route53HealthCheck.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.isTerraformResource"></a>

```java
import io.cdktn.providers.aws.route53_health_check.Route53HealthCheck;

Route53HealthCheck.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.generateConfigForImport"></a>

```java
import io.cdktn.providers.aws.route53_health_check.Route53HealthCheck;

Route53HealthCheck.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),Route53HealthCheck.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a Route53HealthCheck resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the Route53HealthCheck to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing Route53HealthCheck that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the Route53HealthCheck to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.arn">arn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.childHealthchecksInput">childHealthchecksInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.childHealthThresholdInput">childHealthThresholdInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.cloudwatchAlarmNameInput">cloudwatchAlarmNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.cloudwatchAlarmRegionInput">cloudwatchAlarmRegionInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.disabledInput">disabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.enableSniInput">enableSniInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.failureThresholdInput">failureThresholdInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.fqdnInput">fqdnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.idInput">idInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.insufficientDataHealthStatusInput">insufficientDataHealthStatusInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.invertHealthcheckInput">invertHealthcheckInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.ipAddressInput">ipAddressInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.measureLatencyInput">measureLatencyInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.portInput">portInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.referenceNameInput">referenceNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.regionsInput">regionsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.requestIntervalInput">requestIntervalInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.resourcePathInput">resourcePathInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.routingControlArnInput">routingControlArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.searchStringInput">searchStringInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.tagsAllInput">tagsAllInput</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.tagsInput">tagsInput</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.triggersInput">triggersInput</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.typeInput">typeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.childHealthchecks">childHealthchecks</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.childHealthThreshold">childHealthThreshold</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.cloudwatchAlarmName">cloudwatchAlarmName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.cloudwatchAlarmRegion">cloudwatchAlarmRegion</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.disabled">disabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.enableSni">enableSni</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.failureThreshold">failureThreshold</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.fqdn">fqdn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.insufficientDataHealthStatus">insufficientDataHealthStatus</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.invertHealthcheck">invertHealthcheck</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.ipAddress">ipAddress</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.measureLatency">measureLatency</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.port">port</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.referenceName">referenceName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.regions">regions</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.requestInterval">requestInterval</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.resourcePath">resourcePath</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.routingControlArn">routingControlArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.searchString">searchString</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.tags">tags</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.tagsAll">tagsAll</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.triggers">triggers</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.type">type</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.arn"></a>

```java
public java.lang.String getArn();
```

- *Type:* java.lang.String

---

##### `childHealthchecksInput`<sup>Optional</sup> <a name="childHealthchecksInput" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.childHealthchecksInput"></a>

```java
public java.util.List<java.lang.String> getChildHealthchecksInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `childHealthThresholdInput`<sup>Optional</sup> <a name="childHealthThresholdInput" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.childHealthThresholdInput"></a>

```java
public java.lang.Number getChildHealthThresholdInput();
```

- *Type:* java.lang.Number

---

##### `cloudwatchAlarmNameInput`<sup>Optional</sup> <a name="cloudwatchAlarmNameInput" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.cloudwatchAlarmNameInput"></a>

```java
public java.lang.String getCloudwatchAlarmNameInput();
```

- *Type:* java.lang.String

---

##### `cloudwatchAlarmRegionInput`<sup>Optional</sup> <a name="cloudwatchAlarmRegionInput" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.cloudwatchAlarmRegionInput"></a>

```java
public java.lang.String getCloudwatchAlarmRegionInput();
```

- *Type:* java.lang.String

---

##### `disabledInput`<sup>Optional</sup> <a name="disabledInput" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.disabledInput"></a>

```java
public java.lang.Boolean|IResolvable getDisabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `enableSniInput`<sup>Optional</sup> <a name="enableSniInput" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.enableSniInput"></a>

```java
public java.lang.Boolean|IResolvable getEnableSniInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `failureThresholdInput`<sup>Optional</sup> <a name="failureThresholdInput" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.failureThresholdInput"></a>

```java
public java.lang.Number getFailureThresholdInput();
```

- *Type:* java.lang.Number

---

##### `fqdnInput`<sup>Optional</sup> <a name="fqdnInput" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.fqdnInput"></a>

```java
public java.lang.String getFqdnInput();
```

- *Type:* java.lang.String

---

##### `idInput`<sup>Optional</sup> <a name="idInput" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.idInput"></a>

```java
public java.lang.String getIdInput();
```

- *Type:* java.lang.String

---

##### `insufficientDataHealthStatusInput`<sup>Optional</sup> <a name="insufficientDataHealthStatusInput" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.insufficientDataHealthStatusInput"></a>

```java
public java.lang.String getInsufficientDataHealthStatusInput();
```

- *Type:* java.lang.String

---

##### `invertHealthcheckInput`<sup>Optional</sup> <a name="invertHealthcheckInput" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.invertHealthcheckInput"></a>

```java
public java.lang.Boolean|IResolvable getInvertHealthcheckInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `ipAddressInput`<sup>Optional</sup> <a name="ipAddressInput" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.ipAddressInput"></a>

```java
public java.lang.String getIpAddressInput();
```

- *Type:* java.lang.String

---

##### `measureLatencyInput`<sup>Optional</sup> <a name="measureLatencyInput" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.measureLatencyInput"></a>

```java
public java.lang.Boolean|IResolvable getMeasureLatencyInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `portInput`<sup>Optional</sup> <a name="portInput" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.portInput"></a>

```java
public java.lang.Number getPortInput();
```

- *Type:* java.lang.Number

---

##### `referenceNameInput`<sup>Optional</sup> <a name="referenceNameInput" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.referenceNameInput"></a>

```java
public java.lang.String getReferenceNameInput();
```

- *Type:* java.lang.String

---

##### `regionsInput`<sup>Optional</sup> <a name="regionsInput" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.regionsInput"></a>

```java
public java.util.List<java.lang.String> getRegionsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `requestIntervalInput`<sup>Optional</sup> <a name="requestIntervalInput" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.requestIntervalInput"></a>

```java
public java.lang.Number getRequestIntervalInput();
```

- *Type:* java.lang.Number

---

##### `resourcePathInput`<sup>Optional</sup> <a name="resourcePathInput" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.resourcePathInput"></a>

```java
public java.lang.String getResourcePathInput();
```

- *Type:* java.lang.String

---

##### `routingControlArnInput`<sup>Optional</sup> <a name="routingControlArnInput" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.routingControlArnInput"></a>

```java
public java.lang.String getRoutingControlArnInput();
```

- *Type:* java.lang.String

---

##### `searchStringInput`<sup>Optional</sup> <a name="searchStringInput" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.searchStringInput"></a>

```java
public java.lang.String getSearchStringInput();
```

- *Type:* java.lang.String

---

##### `tagsAllInput`<sup>Optional</sup> <a name="tagsAllInput" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.tagsAllInput"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getTagsAllInput();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.tagsInput"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getTagsInput();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

---

##### `triggersInput`<sup>Optional</sup> <a name="triggersInput" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.triggersInput"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getTriggersInput();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

---

##### `typeInput`<sup>Optional</sup> <a name="typeInput" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.typeInput"></a>

```java
public java.lang.String getTypeInput();
```

- *Type:* java.lang.String

---

##### `childHealthchecks`<sup>Required</sup> <a name="childHealthchecks" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.childHealthchecks"></a>

```java
public java.util.List<java.lang.String> getChildHealthchecks();
```

- *Type:* java.util.List<java.lang.String>

---

##### `childHealthThreshold`<sup>Required</sup> <a name="childHealthThreshold" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.childHealthThreshold"></a>

```java
public java.lang.Number getChildHealthThreshold();
```

- *Type:* java.lang.Number

---

##### `cloudwatchAlarmName`<sup>Required</sup> <a name="cloudwatchAlarmName" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.cloudwatchAlarmName"></a>

```java
public java.lang.String getCloudwatchAlarmName();
```

- *Type:* java.lang.String

---

##### `cloudwatchAlarmRegion`<sup>Required</sup> <a name="cloudwatchAlarmRegion" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.cloudwatchAlarmRegion"></a>

```java
public java.lang.String getCloudwatchAlarmRegion();
```

- *Type:* java.lang.String

---

##### `disabled`<sup>Required</sup> <a name="disabled" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.disabled"></a>

```java
public java.lang.Boolean|IResolvable getDisabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `enableSni`<sup>Required</sup> <a name="enableSni" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.enableSni"></a>

```java
public java.lang.Boolean|IResolvable getEnableSni();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `failureThreshold`<sup>Required</sup> <a name="failureThreshold" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.failureThreshold"></a>

```java
public java.lang.Number getFailureThreshold();
```

- *Type:* java.lang.Number

---

##### `fqdn`<sup>Required</sup> <a name="fqdn" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.fqdn"></a>

```java
public java.lang.String getFqdn();
```

- *Type:* java.lang.String

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `insufficientDataHealthStatus`<sup>Required</sup> <a name="insufficientDataHealthStatus" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.insufficientDataHealthStatus"></a>

```java
public java.lang.String getInsufficientDataHealthStatus();
```

- *Type:* java.lang.String

---

##### `invertHealthcheck`<sup>Required</sup> <a name="invertHealthcheck" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.invertHealthcheck"></a>

```java
public java.lang.Boolean|IResolvable getInvertHealthcheck();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `ipAddress`<sup>Required</sup> <a name="ipAddress" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.ipAddress"></a>

```java
public java.lang.String getIpAddress();
```

- *Type:* java.lang.String

---

##### `measureLatency`<sup>Required</sup> <a name="measureLatency" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.measureLatency"></a>

```java
public java.lang.Boolean|IResolvable getMeasureLatency();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `port`<sup>Required</sup> <a name="port" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.port"></a>

```java
public java.lang.Number getPort();
```

- *Type:* java.lang.Number

---

##### `referenceName`<sup>Required</sup> <a name="referenceName" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.referenceName"></a>

```java
public java.lang.String getReferenceName();
```

- *Type:* java.lang.String

---

##### `regions`<sup>Required</sup> <a name="regions" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.regions"></a>

```java
public java.util.List<java.lang.String> getRegions();
```

- *Type:* java.util.List<java.lang.String>

---

##### `requestInterval`<sup>Required</sup> <a name="requestInterval" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.requestInterval"></a>

```java
public java.lang.Number getRequestInterval();
```

- *Type:* java.lang.Number

---

##### `resourcePath`<sup>Required</sup> <a name="resourcePath" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.resourcePath"></a>

```java
public java.lang.String getResourcePath();
```

- *Type:* java.lang.String

---

##### `routingControlArn`<sup>Required</sup> <a name="routingControlArn" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.routingControlArn"></a>

```java
public java.lang.String getRoutingControlArn();
```

- *Type:* java.lang.String

---

##### `searchString`<sup>Required</sup> <a name="searchString" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.searchString"></a>

```java
public java.lang.String getSearchString();
```

- *Type:* java.lang.String

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.tags"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getTags();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

---

##### `tagsAll`<sup>Required</sup> <a name="tagsAll" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.tagsAll"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getTagsAll();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

---

##### `triggers`<sup>Required</sup> <a name="triggers" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.triggers"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getTriggers();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.type"></a>

```java
public java.lang.String getType();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheck.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### Route53HealthCheckConfig <a name="Route53HealthCheckConfig" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.Initializer"></a>

```java
import io.cdktn.providers.aws.route53_health_check.Route53HealthCheckConfig;

Route53HealthCheckConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .type(java.lang.String)
//  .childHealthchecks(java.util.List<java.lang.String>)
//  .childHealthThreshold(java.lang.Number)
//  .cloudwatchAlarmName(java.lang.String)
//  .cloudwatchAlarmRegion(java.lang.String)
//  .disabled(java.lang.Boolean|IResolvable)
//  .enableSni(java.lang.Boolean|IResolvable)
//  .failureThreshold(java.lang.Number)
//  .fqdn(java.lang.String)
//  .id(java.lang.String)
//  .insufficientDataHealthStatus(java.lang.String)
//  .invertHealthcheck(java.lang.Boolean|IResolvable)
//  .ipAddress(java.lang.String)
//  .measureLatency(java.lang.Boolean|IResolvable)
//  .port(java.lang.Number)
//  .referenceName(java.lang.String)
//  .regions(java.util.List<java.lang.String>)
//  .requestInterval(java.lang.Number)
//  .resourcePath(java.lang.String)
//  .routingControlArn(java.lang.String)
//  .searchString(java.lang.String)
//  .tags(java.util.Map<java.lang.String, java.lang.String>)
//  .tagsAll(java.util.Map<java.lang.String, java.lang.String>)
//  .triggers(java.util.Map<java.lang.String, java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.type">type</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#type \| Route53HealthCheck#type}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.childHealthchecks">childHealthchecks</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#child_healthchecks \| Route53HealthCheck#child_healthchecks}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.childHealthThreshold">childHealthThreshold</a></code> | <code>java.lang.Number</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#child_health_threshold \| Route53HealthCheck#child_health_threshold}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.cloudwatchAlarmName">cloudwatchAlarmName</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#cloudwatch_alarm_name \| Route53HealthCheck#cloudwatch_alarm_name}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.cloudwatchAlarmRegion">cloudwatchAlarmRegion</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#cloudwatch_alarm_region \| Route53HealthCheck#cloudwatch_alarm_region}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.disabled">disabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#disabled \| Route53HealthCheck#disabled}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.enableSni">enableSni</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#enable_sni \| Route53HealthCheck#enable_sni}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.failureThreshold">failureThreshold</a></code> | <code>java.lang.Number</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#failure_threshold \| Route53HealthCheck#failure_threshold}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.fqdn">fqdn</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#fqdn \| Route53HealthCheck#fqdn}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.id">id</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#id \| Route53HealthCheck#id}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.insufficientDataHealthStatus">insufficientDataHealthStatus</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#insufficient_data_health_status \| Route53HealthCheck#insufficient_data_health_status}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.invertHealthcheck">invertHealthcheck</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#invert_healthcheck \| Route53HealthCheck#invert_healthcheck}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.ipAddress">ipAddress</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#ip_address \| Route53HealthCheck#ip_address}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.measureLatency">measureLatency</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#measure_latency \| Route53HealthCheck#measure_latency}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.port">port</a></code> | <code>java.lang.Number</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#port \| Route53HealthCheck#port}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.referenceName">referenceName</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#reference_name \| Route53HealthCheck#reference_name}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.regions">regions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#regions \| Route53HealthCheck#regions}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.requestInterval">requestInterval</a></code> | <code>java.lang.Number</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#request_interval \| Route53HealthCheck#request_interval}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.resourcePath">resourcePath</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#resource_path \| Route53HealthCheck#resource_path}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.routingControlArn">routingControlArn</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#routing_control_arn \| Route53HealthCheck#routing_control_arn}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.searchString">searchString</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#search_string \| Route53HealthCheck#search_string}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.tags">tags</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#tags \| Route53HealthCheck#tags}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.tagsAll">tagsAll</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#tags_all \| Route53HealthCheck#tags_all}. |
| <code><a href="#@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.triggers">triggers</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#triggers \| Route53HealthCheck#triggers}. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.type"></a>

```java
public java.lang.String getType();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#type | Route53HealthCheck#type}.

---

##### `childHealthchecks`<sup>Optional</sup> <a name="childHealthchecks" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.childHealthchecks"></a>

```java
public java.util.List<java.lang.String> getChildHealthchecks();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#child_healthchecks | Route53HealthCheck#child_healthchecks}.

---

##### `childHealthThreshold`<sup>Optional</sup> <a name="childHealthThreshold" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.childHealthThreshold"></a>

```java
public java.lang.Number getChildHealthThreshold();
```

- *Type:* java.lang.Number

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#child_health_threshold | Route53HealthCheck#child_health_threshold}.

---

##### `cloudwatchAlarmName`<sup>Optional</sup> <a name="cloudwatchAlarmName" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.cloudwatchAlarmName"></a>

```java
public java.lang.String getCloudwatchAlarmName();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#cloudwatch_alarm_name | Route53HealthCheck#cloudwatch_alarm_name}.

---

##### `cloudwatchAlarmRegion`<sup>Optional</sup> <a name="cloudwatchAlarmRegion" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.cloudwatchAlarmRegion"></a>

```java
public java.lang.String getCloudwatchAlarmRegion();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#cloudwatch_alarm_region | Route53HealthCheck#cloudwatch_alarm_region}.

---

##### `disabled`<sup>Optional</sup> <a name="disabled" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.disabled"></a>

```java
public java.lang.Boolean|IResolvable getDisabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#disabled | Route53HealthCheck#disabled}.

---

##### `enableSni`<sup>Optional</sup> <a name="enableSni" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.enableSni"></a>

```java
public java.lang.Boolean|IResolvable getEnableSni();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#enable_sni | Route53HealthCheck#enable_sni}.

---

##### `failureThreshold`<sup>Optional</sup> <a name="failureThreshold" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.failureThreshold"></a>

```java
public java.lang.Number getFailureThreshold();
```

- *Type:* java.lang.Number

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#failure_threshold | Route53HealthCheck#failure_threshold}.

---

##### `fqdn`<sup>Optional</sup> <a name="fqdn" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.fqdn"></a>

```java
public java.lang.String getFqdn();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#fqdn | Route53HealthCheck#fqdn}.

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#id | Route53HealthCheck#id}.

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `insufficientDataHealthStatus`<sup>Optional</sup> <a name="insufficientDataHealthStatus" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.insufficientDataHealthStatus"></a>

```java
public java.lang.String getInsufficientDataHealthStatus();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#insufficient_data_health_status | Route53HealthCheck#insufficient_data_health_status}.

---

##### `invertHealthcheck`<sup>Optional</sup> <a name="invertHealthcheck" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.invertHealthcheck"></a>

```java
public java.lang.Boolean|IResolvable getInvertHealthcheck();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#invert_healthcheck | Route53HealthCheck#invert_healthcheck}.

---

##### `ipAddress`<sup>Optional</sup> <a name="ipAddress" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.ipAddress"></a>

```java
public java.lang.String getIpAddress();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#ip_address | Route53HealthCheck#ip_address}.

---

##### `measureLatency`<sup>Optional</sup> <a name="measureLatency" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.measureLatency"></a>

```java
public java.lang.Boolean|IResolvable getMeasureLatency();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#measure_latency | Route53HealthCheck#measure_latency}.

---

##### `port`<sup>Optional</sup> <a name="port" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.port"></a>

```java
public java.lang.Number getPort();
```

- *Type:* java.lang.Number

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#port | Route53HealthCheck#port}.

---

##### `referenceName`<sup>Optional</sup> <a name="referenceName" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.referenceName"></a>

```java
public java.lang.String getReferenceName();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#reference_name | Route53HealthCheck#reference_name}.

---

##### `regions`<sup>Optional</sup> <a name="regions" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.regions"></a>

```java
public java.util.List<java.lang.String> getRegions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#regions | Route53HealthCheck#regions}.

---

##### `requestInterval`<sup>Optional</sup> <a name="requestInterval" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.requestInterval"></a>

```java
public java.lang.Number getRequestInterval();
```

- *Type:* java.lang.Number

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#request_interval | Route53HealthCheck#request_interval}.

---

##### `resourcePath`<sup>Optional</sup> <a name="resourcePath" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.resourcePath"></a>

```java
public java.lang.String getResourcePath();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#resource_path | Route53HealthCheck#resource_path}.

---

##### `routingControlArn`<sup>Optional</sup> <a name="routingControlArn" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.routingControlArn"></a>

```java
public java.lang.String getRoutingControlArn();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#routing_control_arn | Route53HealthCheck#routing_control_arn}.

---

##### `searchString`<sup>Optional</sup> <a name="searchString" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.searchString"></a>

```java
public java.lang.String getSearchString();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#search_string | Route53HealthCheck#search_string}.

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.tags"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getTags();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#tags | Route53HealthCheck#tags}.

---

##### `tagsAll`<sup>Optional</sup> <a name="tagsAll" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.tagsAll"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getTagsAll();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#tags_all | Route53HealthCheck#tags_all}.

---

##### `triggers`<sup>Optional</sup> <a name="triggers" id="@cdktn/provider-aws.route53HealthCheck.Route53HealthCheckConfig.property.triggers"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getTriggers();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/route53_health_check#triggers | Route53HealthCheck#triggers}.

---



